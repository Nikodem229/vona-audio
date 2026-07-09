import { PRODUCT } from '../data/product';

/** Builds a cart line item from the currently selected product variant. */
export function createCartItem(variant) {
  return {
    cartId: `${PRODUCT.id}-${variant.id}`,
    productId: PRODUCT.id,
    name: PRODUCT.name,
    variantName: variant.name,
    variantId: variant.id,
    price: PRODUCT.price,
    currency: PRODUCT.currency,
    image: variant.image,
    accentClass: variant.accentClass,
  };
}
