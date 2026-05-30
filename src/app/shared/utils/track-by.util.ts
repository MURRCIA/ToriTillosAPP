export const trackById = <T extends { id: number | string }>(_index: number, item: T): number | string =>
  item.id;

export const trackByProductId = (_index: number, item: { product: { id: number } }): number =>
  item.product.id;
