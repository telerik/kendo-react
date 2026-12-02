import * as React from 'react';

import { Popup } from '@progress/kendo-react-popup';
import { Button } from '@progress/kendo-react-buttons';
import { PRODUCTS, Product } from './data';

import './styles.css';

const starsOf = (rating: number): string => {
    const full = Math.floor(rating);
    const half = rating - full >= 0.5 ? 1 : 0;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
};

const App = () => {
    const [activeIndex, setActiveIndex] = React.useState<number | null>(1);
    const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);
    const [selectedColors, setSelectedColors] = React.useState<Record<number, number>>({});
    const [selectedSizes, setSelectedSizes] = React.useState<Record<number, string>>({});

    const triggerRefs = React.useRef<(HTMLElement | null)[]>([]);

    // Open the second card's popup on mount, matching Angular's ngAfterViewInit
    React.useEffect(() => {
        setAnchorEl(triggerRefs.current[1] ?? null);
    }, []);

    const togglePopup = (index: number, el: HTMLElement) => {
        if (activeIndex === index) {
            closePopup();
        } else {
            setActiveIndex(index);
            setAnchorEl(el);
        }
    };

    const closePopup = () => {
        setActiveIndex(null);
        setAnchorEl(null);
    };

    React.useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                closePopup();
            }
        };
        const onClick = (e: MouseEvent) => {
            if (activeIndex === null) {
                return;
            }
            const target = e.target as HTMLElement;
            if (!target.closest('.preview-popup') && !target.closest('.quick-view-btn')) {
                closePopup();
            }
        };

        document.addEventListener('keydown', onKeyDown);
        document.addEventListener('click', onClick);
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.removeEventListener('click', onClick);
        };
    }, [activeIndex]);

    const activeProduct: Product | null = activeIndex !== null ? PRODUCTS[activeIndex] : null;

    return (
        <div className="demo-container">
            <header className="catalog-header">
                <h2 className="catalog-title">New Arrivals</h2>
                <p className="catalog-subtitle">
                    Hover over a product and click <strong>Quick View</strong> to see details in a popup.
                </p>
            </header>

            <div className="product-grid">
                {PRODUCTS.map((product, i) => (
                    <article key={product.id} className={`product-card${activeIndex === i ? ' is-active' : ''}`}>
                        <div className="product-thumb">
                            <img src={product.image} alt={product.name} className="product-img" />
                            {product.badge && (
                                <span className={`product-badge badge-${product.badgeType}`}>{product.badge}</span>
                            )}
                            <div className="quick-view-overlay">
                                <Button
                                    themeColor="base"
                                    size="large"
                                    className="quick-view-btn"
                                    ref={(el) => {
                                        triggerRefs.current[i] = el ? el.element : null;
                                    }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        togglePopup(i, triggerRefs.current[i]!);
                                    }}
                                >
                                    {activeIndex === i ? '✕ Close' : 'Quick View'}
                                </Button>
                            </div>
                        </div>

                        <div className="product-card-body">
                            <span className="product-brand">{product.brand}</span>
                            <p className="product-name">{product.name}</p>
                            <div className="product-footer">
                                <div className="product-rating">
                                    <span className="stars">{starsOf(product.rating)}</span>
                                    <span className="review-count">({product.reviews})</span>
                                </div>
                                <div className="product-pricing">
                                    <span className="product-price">${product.price}</span>
                                    {product.originalPrice > product.price && (
                                        <span className="product-original">${product.originalPrice}</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {activeProduct && (
                <Popup
                    anchor={anchorEl}
                    show={activeIndex !== null}
                    anchorAlign={{ horizontal: 'center', vertical: 'bottom' }}
                    popupAlign={{ horizontal: 'center', vertical: 'top' }}
                    margin={{ horizontal: 0, vertical: 12 }}
                    positionMode="fixed"
                    popupClass="preview-popup-overlay"
                    onAnchorViewportLeave={closePopup}
                >
                    <div className="preview-popup">
                        <div className="preview-body">
                            <div className="preview-header-row">
                                <div className="preview-title-block">
                                    <span className="preview-brand">{activeProduct.brand}</span>
                                    <h3 className="preview-name">{activeProduct.name}</h3>
                                    <div className="preview-rating">
                                        <span className="stars">{starsOf(activeProduct.rating)}</span>
                                        <span className="review-count">
                                            {activeProduct.rating} &middot; {activeProduct.reviews} reviews
                                        </span>
                                    </div>
                                </div>
                                <div className="preview-price-block">
                                    <span className="preview-price">${activeProduct.price}</span>
                                    {activeProduct.originalPrice > activeProduct.price && (
                                        <span className="preview-original">${activeProduct.originalPrice}</span>
                                    )}
                                </div>
                            </div>

                            <p className="preview-description">{activeProduct.description}</p>

                            <div className="preview-section">
                                <p className="preview-section-label">
                                    {'Color '}
                                    <span className="selected-label">
                                        &mdash; {activeProduct.colors[selectedColors[activeProduct.id] ?? 0]?.name}
                                    </span>
                                </p>
                                <div className="color-options">
                                    {activeProduct.colors.map((color, ci) => (
                                        <button
                                            key={color.hex}
                                            type="button"
                                            className={`color-chip${
                                                (selectedColors[activeProduct.id] ?? 0) === ci ? ' selected' : ''
                                            }`}
                                            style={{ background: color.hex }}
                                            title={color.name}
                                            onClick={() =>
                                                setSelectedColors((prev) => ({ ...prev, [activeProduct.id]: ci }))
                                            }
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="preview-section">
                                <p className="preview-section-label">
                                    Size
                                    {selectedSizes[activeProduct.id] && (
                                        <span className="selected-label">
                                            {' '}
                                            &mdash; {selectedSizes[activeProduct.id]}
                                        </span>
                                    )}
                                </p>
                                <div className="size-options">
                                    {activeProduct.sizes.map((size) => (
                                        <button
                                            key={size}
                                            type="button"
                                            className={`size-chip${
                                                selectedSizes[activeProduct.id] === size ? ' selected' : ''
                                            }`}
                                            onClick={() =>
                                                setSelectedSizes((prev) => ({ ...prev, [activeProduct.id]: size }))
                                            }
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="preview-actions">
                                <Button themeColor="primary" size="large" className="add-to-cart-btn">
                                    Add to Cart
                                </Button>
                            </div>
                        </div>
                    </div>
                </Popup>
            )}
        </div>
    );
};

export default App;
