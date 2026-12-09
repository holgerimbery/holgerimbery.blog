(() => {
  const filter = document.querySelector('.tag-year-filter');
  const type = document.querySelector('#year-type');
  const select = document.querySelector('#publishing-year');
  const description = document.querySelector('.tag-year-filter__description');
  const empty = document.querySelector('.tag-filter-empty');
  const products = [...document.querySelectorAll('.tag-product-filter__option')];
  const sections = [...document.querySelectorAll('.tags__inner')];
  const chips = new Map([...document.querySelectorAll('.tag__item')].map(chip => [
    chip.dataset.tagIndex,
    chip,
  ]));
  const groups = sections.map(section => {
    const posts = [...section.querySelectorAll('.tag__post')];
    const chip = chips.get(section.dataset.tagIndex);
    const count = chip.querySelector('.tag__count');
    return { section, posts, chip, count, originalCount: count.textContent };
  });
  const postTags = new Map(groups.flatMap(group => group.posts.map(post => [
    post, JSON.parse(post.dataset.postTags),
  ])));

  const publishingYear = post => {
    const [year, month] = post.dataset.publicationDate.split('-').map(Number);
    return String(year - (type.value === 'mvp' && month < 4 ? 1 : 0));
  };

  const filterPosts = () => {
    const selectedProducts = products.filter(product => product.checked).map(product => product.value);
    const active = select.value !== '' || selectedProducts.length > 0;
    let hasResults = false;
    groups.forEach(({ section, posts, chip, count, originalCount }) => {
      let visible = 0;
      posts.forEach(post => {
        post.hidden = (select.value !== '' && publishingYear(post) !== select.value) ||
          (selectedProducts.length > 0 && !selectedProducts.some(product => postTags.get(post).includes(product)));
        if (!post.hidden) visible += 1;
      });
      if (visible > 0) hasResults = true;
      section.hidden = active && visible === 0;
      chip.hidden = section.hidden;
      count.textContent = active ? String(visible) : originalCount;
    });
    empty.hidden = !active || hasResults;
  };

  const updateYears = selectedYear => {
    const years = new Set(groups.flatMap(group => group.posts.map(publishingYear)));
    select.options.length = 1;
    [...years].sort((a, b) => Number(b) - Number(a)).forEach(year => {
      const option = document.createElement('option');
      option.value = year;
      option.textContent = type.value === 'mvp' ? `${year}–${Number(year) + 1}` : year;
      select.appendChild(option);
    });
    select.value = years.has(selectedYear) ? selectedYear : '';
    description.textContent = type.value === 'mvp' ? '1 April to 31 March' : '1 January to 31 December';
    filterPosts();
  };

  const readUrl = () => {
    const params = new URL(window.location.href).searchParams;
    type.value = params.get('yearType') === 'mvp' ? 'mvp' : 'calendar';
    const selectedProducts = new Set(params.getAll('product'));
    products.forEach(product => { product.checked = selectedProducts.has(product.value); });
    updateYears(params.get('year'));
  };
  const writeUrl = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('yearType', type.value);
    if (select.value) {
      url.searchParams.set('year', select.value);
    } else {
      url.searchParams.delete('year');
    }
    url.searchParams.delete('product');
    products.filter(product => product.checked).forEach(product => {
      url.searchParams.append('product', product.value);
    });
    window.history.pushState(null, '', url.href);
  };

  type.addEventListener('change', () => {
    updateYears('');
    writeUrl();
  });
  select.addEventListener('change', () => {
    filterPosts();
    writeUrl();
  });
  products.forEach(product => product.addEventListener('change', () => {
    filterPosts();
    writeUrl();
  }));
  window.addEventListener('popstate', readUrl);
  readUrl();
  filter.hidden = false;
})();
