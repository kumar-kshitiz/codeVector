document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('product-grid');
    const paginationControls = document.getElementById('pagination-controls');
    const loadingSpinner = document.getElementById('loading-spinner');
    const categoryFilter = document.getElementById('category-filter');
    
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const pageIndicator = document.getElementById('page-indicator');

    let currentPage = 1;
    let cursorHistory = [null]; // cursorHistory[0] is always null (Page 1)
    let isFetching = false;

    // Icons SVGs
    const icons = {
        storage: '<svg class="spec-icon" viewBox="0 0 24 24"><path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6z"></path><path d="M4 10h16"></path><path d="M4 14h16"></path></svg>',
        ram: '<svg class="spec-icon" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>',
        camera: '<svg class="spec-icon" viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>'
    };

    const fetchProducts = async () => {
        if (isFetching) return;
        isFetching = true;

        productGrid.innerHTML = '';
        paginationControls.style.display = 'none';
        loadingSpinner.style.display = 'block';

        try {
            const cursor = cursorHistory[currentPage - 1];
            const category = categoryFilter.value;

            let url = `/products?limit=12`;
            if (cursor) url += `&cursor=${encodeURIComponent(cursor)}`;
            if (category) url += `&category=${encodeURIComponent(category)}`;

            const response = await fetch(url);
            if (!response.ok) throw new Error('Failed to fetch products');

            const data = await response.json();
            
            if (data.data && data.data.length > 0) {
                renderProducts(data.data);
                
                // Update next page cursor if there's more data
                if (data.nextCursor) {
                    cursorHistory[currentPage] = data.nextCursor;
                    nextBtn.disabled = false;
                } else {
                    // Truncate history if no more pages
                    cursorHistory.length = currentPage;
                    nextBtn.disabled = true;
                }

                prevBtn.disabled = currentPage === 1;
                pageIndicator.textContent = `Page ${currentPage}`;
                paginationControls.style.display = 'flex';
            } else {
                productGrid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); padding: 2rem;">No products found.</div>';
                paginationControls.style.display = 'none';
            }

        } catch (error) {
            console.error('Error:', error);
            productGrid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; color: #ef4444; padding: 2rem;">Error loading products.</div>';
            paginationControls.style.display = 'none';
        } finally {
            isFetching = false;
            loadingSpinner.style.display = 'none';
        }
    };

    const renderProducts = (products) => {
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'card';
            
            const formatter = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 0
            });
            
            const priceHtml = formatter.format(product.price);
            const discountHtml = product.discount > 0 
                ? `<div class="discount">${product.discount}% OFF</div>` 
                : '';

            card.innerHTML = `
                <div class="card-category">${product.category}</div>
                <h3 class="card-title">${product.product_name}</h3>
                <div class="card-specs">
                    <div class="spec-item" title="Storage">
                        ${icons.storage}
                        <span>${product.storage}</span>
                    </div>
                    <div class="spec-item" title="RAM">
                        ${icons.ram}
                        <span>${product.ram}</span>
                    </div>
                    <div class="spec-item" title="Camera">
                        ${icons.camera}
                        <span>${product.camera}</span>
                    </div>
                </div>
                <div class="card-footer">
                    <div class="price-container">
                        <div class="price">${priceHtml}</div>
                        ${discountHtml}
                    </div>
                </div>
            `;
            productGrid.appendChild(card);
        });
    };

    // Event Listeners
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            fetchProducts();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (cursorHistory[currentPage]) { // Only proceed if we have a next cursor
            currentPage++;
            fetchProducts();
        }
    });

    categoryFilter.addEventListener('change', () => {
        currentPage = 1;
        cursorHistory = [null];
        fetchProducts();
    });

    // Initial fetch
    fetchProducts();
});
