// Types
export type FetchImageType = {
  id: number;
  download_url: string;
};

// Get img async func
async function fetchImgArr(
  pageNum: string,
  limit: string,
): Promise<FetchImageType[]> {
  const response = await fetch(
    `https://picsum.photos/v2/list?page=${pageNum}&limit=${limit}`,
  );
  if (!response.ok) {
    throw new Error(`HTTP Error, status: ${response.status}`);
  }
  const data: FetchImageType[] = await response.json();
  return data;
}

export const getImgFromAPI = fetchImgArr("65", "5");
