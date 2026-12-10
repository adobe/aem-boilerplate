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
  const inlined = [...block.parentElement.children].filter((el) => el !== block);
  let fragment;
  if (inlined.length) {
    fragment = document.createElement('main');
    fragment.append(...inlined);
    decorateMain(fragment);
    await loadSections(fragment);
  } else {
    const footerMeta = getMetadata('footer');
    const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
    fragment = await loadFragment(footerPath);
  }

  // decorate footer DOM
  block.textContent = '';
  const footer = document.createElement('div');
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  block.append(footer);
}
