import { getMetadata, loadSections } from '../../scripts/aem.js';
// eslint-disable-next-line import/no-cycle
import { decorateMain } from '../../scripts/scripts.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  // use server-side inlined footer, or load footer as fragment
  const footerEl = block.parentElement;
  let fragment;
  if (footerEl.dataset.src) {
    block.replaceChildren(...[...footerEl.children].filter((el) => el !== block));
    decorateMain(block);
    await loadSections(block);
    fragment = block;
  } else {
    const footerMeta = getMetadata('footer');
    const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
    fragment = await loadFragment(footerPath);
    block.textContent = '';
  }

  // decorate footer DOM
  const footer = document.createElement('div');
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  block.append(footer);
}
