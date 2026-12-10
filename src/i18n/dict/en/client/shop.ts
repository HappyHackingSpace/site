export const shop = {
  products: {
    pixelated: 'Pixelated',
    believeIt: 'Believe it',
    frenz: 'Frenz',
    fanta: 'Fanta, HHS edition',
    minecraft: 'Minecraft, HHS edition',
    pack: 'Sticker pack'
  },
  priceSoon: 'price soon',
  add: 'Add to cart',
  addNamed: 'Add {name} to the cart',
  inCart: 'in cart: {n}',
  cart: {
    title: 'cart',
    empty: 'Nothing here yet. Pick a sticker.',
    count: 'items: {n}',
    more: 'One more {name}',
    less: 'One less {name}',
    remove: 'Remove {name}',
    max: 'At most {n} of each.',
    total: 'total',
    totalLater: 'The total is set when payments open.',
    clear: 'Empty the cart',
    added: '{name} added. Items in cart: {n}.',
    changed: '{name}: {n} in cart.',
    removed: '{name} removed.',
    cleared: 'The cart is empty.'
  },
  checkout: {
    button: 'Check out',
    sending: 'Checking out...',
    paymentsClosed:
      'Payments are not open yet. Until they are, <meetup>pick your stickers up at a meetup</meetup> or write to <mail>{email}</mail> with what is in your cart.',
    notPriced: 'Some of these have no price yet, so they cannot be paid for online. Write to {email} and we will sort it out.',
    badCart: 'The cart could not be read. Empty it and try again.',
    unknownItem: 'Something in the cart is no longer in the shop. Remove it and try again.',
    badQuantity: 'Each item can be ordered 1 to {max} times.',
    tooManyItems: 'That is too many lines for one order.',
    soldOut: 'Something in the cart has run out. Remove it and try again.',
    failed: 'Checkout did not start. Try again, or write to {email}.'
  }
}
