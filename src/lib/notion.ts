import 'server-only';
import { ProjectPost } from '@/types';
import { Client } from '@notionhq/client';
import { NotionToMarkdown } from 'notion-to-md';

const NOTION_RETRY_STATUSES = [502, 503, 504];
const NOTION_RETRY_COUNT = 2;
const NOTION_RETRY_DELAY_MS = 1500;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function isRetryableNotionError(error: unknown): boolean {
  const e = error as { status?: number; message?: string };
  if (typeof e.status === 'number' && NOTION_RETRY_STATUSES.includes(e.status)) return true;
  const msg = e.message ?? '';
  return /502|503|504/.test(String(msg));
}

const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

const n2m = new NotionToMarkdown({ notionClient: notion });

// Stage the approved wording only in the protected preview; Notion content remains the source.
const portfolioPreview = process.env.VERCEL_ENV === 'preview';
const cloverProjectId = '436760e0-712e-81da-82e3-f60c15e8d968';
const cloverPreviewTitle = '사내 어드민 개발 · CLOVER 이관';
const cloverPreviewSummary = '기존 어드민 운영 기능을 개발하고, 회원·라이선스·조직·인보이스·매출 통계를 새 어드민 CLOVER로 이관.';
const cloverPreviewTimeline = [
  '- 2024.09~ 기존 Vue 3 어드민에서 어뷰징 케이스 관리 등 운영 기능 개발',
  '- 2026.11~ 새 어드민 CLOVER로 레거시 기능을 이관하고 신규 어드민 API로 전환',
].join('\n');

// Keep the PDF in the CMS, not in public Git history.
const RESUME_FILE_BLOCK_ID = '437760e0-712e-814b-bc4d-f8e10e44185e';
const PREVIEW_RESUME_FILE_BLOCK_ID = '437760e0-712e-81ad-b711-eb0cd96f9804';
const RESUME_FILE_BLOCK_IDS = new Set([
  PREVIEW_RESUME_FILE_BLOCK_ID,
  RESUME_FILE_BLOCK_ID,
  '437760e0-712e-8194-a8f8-ed0083b0ce47', // Previous PDF remains hidden from project details.
]);
const NOTION_FILE_ORIGINS = new Set([
  'https://prod-files-secure.s3.us-west-2.amazonaws.com',
  'https://s3.us-west-2.amazonaws.com',
  'https://file.notion.so',
]);

export async function getResumePdf(): Promise<ArrayBuffer> {
  if (portfolioPreview) {
    try {
      return await readResumePdfBlock(PREVIEW_RESUME_FILE_BLOCK_ID);
    } catch (error) {
      console.warn('Preview résumé unavailable; using published file', { code: (error as { code?: string }).code });
    }
  }
  return readResumePdfBlock(RESUME_FILE_BLOCK_ID);
}

async function readResumePdfBlock(blockId: string): Promise<ArrayBuffer> {
  const block = await notion.blocks.retrieve({ block_id: blockId });
  if (!('type' in block)) throw new Error('Resume block unavailable');
  const asset = block.type === 'file' ? block.file : block.type === 'pdf' ? block.pdf : null;
  if (asset?.type !== 'file') throw new Error('Resume file unavailable');

  const url = new URL(asset.file.url);
  if (!NOTION_FILE_ORIGINS.has(url.origin) || url.username || url.password) {
    throw new Error('Unexpected resume file origin');
  }

  const response = await fetch(url, {
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error('Unable to retrieve resume');
  const bytes = await response.arrayBuffer();
  if (bytes.byteLength > 2_000_000 || new TextDecoder().decode(bytes.slice(0, 5)) !== '%PDF-') {
    throw new Error('Invalid resume PDF');
  }
  return bytes;
}


function mapNotionPageToPost(page: any): ProjectPost {
  const { properties, cover, id, url: notionUrl } = page;
  const previewClover = portfolioPreview && id === cloverProjectId;
  return {
    id,
    title: previewClover ? cloverPreviewTitle : properties.Name?.title?.map((part: { plain_text: string }) => part.plain_text).join('') || '제목 없음',
    description: previewClover ? cloverPreviewSummary : properties.Description?.rich_text?.map((part: { plain_text: string }) => part.plain_text).join('') || '',
    // cover.file은 1시간 후 만료되는 서명된 S3 URL이라 직접 노출하지 않고
    // /api/cover-image 프록시를 거쳐 매 요청마다 최신 URL로 다시 확인한다.
    // cover.external은 만료되지 않으므로 그대로 사용한다.
    // 지정된 커버가 없는 페이지는 프록시가 본문 첫 이미지를 대신 찾아준다.
    coverImage: cover?.external?.url || `/api/cover-image?pageId=${id}`,
    url: properties.URL?.url || '',
    youtube: properties.Youtube?.url || '',
    tags: properties.Tag?.multi_select?.map((tag: any) => tag.name) || [],
    startDate: properties['Work Period']?.date?.start || '',
    endDate: properties['Work Period']?.date?.end || '',
    notionUrl,
    featured: properties.Featured?.checkbox || false,
    priority: properties.Priority?.number ?? 999,
  };
}

export const getBlogPosts = async (): Promise<ProjectPost[]> => {
  const databaseId = process.env.NOTION_DATABASE_ID;
  if (!databaseId || !process.env.NOTION_TOKEN) {
    throw new Error('Notion server configuration is missing.');
  }

  let lastError: unknown;
  for (let attempt = 0; attempt <= NOTION_RETRY_COUNT; attempt++) {
    try {
      const response = await (notion as any).dataSources.query({
        data_source_id: databaseId,
        sorts: [
          {
            property: 'Priority',
            direction: 'ascending',
          },
        ],
        filter: {
          property: 'Priority',
          number: { less_than: 999 },
        },
      });

      return (response.results as any[]).map(mapNotionPageToPost);
    } catch (error) {
      lastError = error;
      const status = (error as { status?: number }).status;
      console.error('Notion project query failed', { attempt: attempt + 1, status });

      if (attempt < NOTION_RETRY_COUNT && isRetryableNotionError(error)) {
        await sleep(NOTION_RETRY_DELAY_MS);
        continue;
      }
      throw lastError;
    }
  }

  throw lastError;
};

// 4. 마크다운 변환 로직 유지
export const getProjectMarkdown = async (pageId: string): Promise<string> => {
  try {
    if (!pageId) return '';
    const mdblocks = await n2m.pageToMarkdown(pageId);
    const mdString = n2m.toMarkdownString(mdblocks.filter((block) => !RESUME_FILE_BLOCK_IDS.has(block.blockId)));
    const markdown = mdString.parent || '';
    if (portfolioPreview && pageId === cloverProjectId && /^## 요약[ \t]*$/m.test(markdown)) {
      return markdown.replace(/^## 요약[ \t]*$/m, (heading) => `${cloverPreviewTimeline}\n\n${heading}`);
    }
    return markdown;
  } catch (error) {
    console.error('Notion project detail failed', { status: (error as { status?: number }).status });
    throw error;
  }
};

// 5. 상세 정보 로직 유지
export const getProjectDetail = async (pageId: string) => {
  try {
    const pageResponse = await notion.pages.retrieve({ page_id: pageId });
    const blocksResponse = await notion.blocks.children.list({
      block_id: pageId,
    });
    return {
      page: pageResponse,
      blocks: blocksResponse.results,
    };
  } catch (error) {
    console.error('SDK Detail Error:', error);
    throw error;
  }
};

// 6. 커버 이미지의 최신 서명 URL 조회 (S3 서명 URL은 발급 후 약 1시간 뒤 만료됨)
// 페이지에 지정된 커버가 없으면, 직접 첨부한 이미지를 못 찾는 문제를 막기 위해
// 본문에 있는 첫 번째 이미지 블록을 대신 사용한다.
export const getCoverImageUrl = async (pageId: string): Promise<string | null> => {
  try {
    const page = (await notion.pages.retrieve({ page_id: pageId })) as any;
    if (page.cover?.file?.url) return page.cover.file.url;
    if (page.cover?.external?.url) return page.cover.external.url;

    const blocks = await notion.blocks.children.list({ block_id: pageId, page_size: 20 });
    const imageBlock = (blocks.results as any[]).find((block) => block.type === 'image');
    return imageBlock?.image?.file?.url || imageBlock?.image?.external?.url || null;
  } catch (error) {
    console.error('커버 이미지 조회 실패:', error);
    return null;
  }
};
