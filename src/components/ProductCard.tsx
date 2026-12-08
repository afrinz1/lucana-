import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import {
  formatPrice,
  getActivePrice,
  getBasePrice,
  getMainImage,
  getReviewsCount,
  getSavings,
  getSimulatedRating,
  hasDiscount,
  imageAt,
  imageSrcSet,
  isOutOfStock,
  isProductComingSoon,
} from '../utils/productUtils';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, viewMode = 'grid' }) => {
  const { addToCart } = useShop();

  // Sections without live inventory yet render as a plain skeleton instead of
  // placeholder stock imagery and dummy content.
  if (isProductComingSoon(product)) {
    return <ProductCardSkeleton viewMode={viewMode} />;
  }

  const basePrice = getBasePrice(product);
  const activePrice = getActivePrice(product);
  const discounted = hasDiscount(product);
  const outOfStock = isOutOfStock(product);
  const mainImage = getMainImage(product);
  const rating = getSimulatedRating(product);
  const reviewsCount = getReviewsCount(product);
  const ratingValue = parseFloat(rating);

  if (viewMode === 'list') {
    return (
      <div
        id={`product-card-list-${product.slug}`}
        className="flex flex-col sm:flex-row bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
      >
        {/* Product Image */}
        <div className="relative w-full sm:w-64 h-48 bg-gray-50 flex-shrink-0">
          <Link to={`/product/${product.slug}`} className="block w-full h-full">
            <img
              src={imageAt(mainImage, 640)}
              srcSet={imageSrcSet(mainImage, [400, 640])}
              sizes="(max-width: 640px) 100vw, 256px"
              width={640}
              height={480}
              alt={`${product.name} — ${product.brand || 'Lucana'} fishing tackle`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </Link>
          {discounted && (
            <span className="absolute top-3 left-3 bg-brand text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Save ₹{getSavings(product).toFixed(0)}
            </span>
          )}
          {outOfStock && (
            <span className="absolute inset-0 bg-white/80 flex items-center justify-center text-sm font-semibold text-gray-500 uppercase tracking-wider">
              Out of Stock
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1.5">
              {product.brand ? (
                <span className="font-medium uppercase tracking-wider text-gray-500">{product.brand}</span>
              ) : (
                <span className="font-medium uppercase tracking-wider text-gray-400">Lucana</span>
              )}
              {product.sub_category && (
                <span className="bg-gray-50 px-2 py-0.5 rounded-full text-[11px] text-gray-500">{product.sub_category}</span>
              )}
            </div>

            <Link
              to={`/product/${product.slug}`}
              className="block font-sans font-semibold text-lg text-gray-900 hover:text-gray-950 transition-colors duration-150 line-clamp-1"
            >
              {product.name}
            </Link>

            {/* Rating */}
            <div className="flex items-center space-x-1.5 mt-2">
              <div className="flex items-center text-amber-500" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${i < Math.floor(ratingValue) ? 'fill-current' : 'text-gray-200'}`}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-gray-700">{rating}</span>
              <span className="text-xs text-gray-400">({reviewsCount} reviews)</span>
            </div>

            <p className="text-sm text-gray-500 mt-3 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-50">
            {/* Price */}
            <div className="flex items-baseline space-x-2">
              <span className="text-xl font-bold text-gray-900">{formatPrice(activePrice)}</span>
              {discounted && (
                <span className="text-sm text-gray-400 line-through">{formatPrice(basePrice)}</span>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <Link
                to={`/product/${product.slug}`}
                className="px-4 py-2 text-xs font-semibold text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-150 flex items-center space-x-1"
              >
                <span>Details</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
              <button
                id={`add-btn-list-${product.slug}`}
                disabled={outOfStock}
                onClick={() => addToCart(product)}
                className={`p-2 bg-ink text-white rounded-lg hover:bg-brand transition-colors duration-200 ${
                  outOfStock ? 'opacity-50 cursor-not-allowed bg-gray-300 hover:bg-gray-300' : ''
                }`}
                title="Add to Cart"
              >
                <ShoppingCart className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid view (Default)
  return (
    <div
      id={`product-card-grid-${product.slug}`}
      className="group flex flex-col h-full bg-white rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden"
    >
      {/* Product Image Wrapper */}
      <div className="relative aspect-square w-full bg-gray-50 overflow-hidden flex items-center justify-center">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={imageAt(mainImage, 600)}
            srcSet={imageSrcSet(mainImage, [300, 600])}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
            width={600}
            height={600}
            alt={`${product.name} — ${product.brand || 'Lucana'} fishing tackle`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Floating Badges */}
        {discounted && (
          <span className="absolute top-3 left-3 bg-brand text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest">
            Sale
          </span>
        )}

        {product.stock <= 5 && product.stock > 0 && (
          <span className="absolute top-3 right-3 bg-amber-500 text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest">
            Only {product.stock} Left
          </span>
        )}

        {outOfStock && (
          <span className="absolute inset-0 bg-white/80 flex items-center justify-center text-sm font-semibold text-gray-500 uppercase tracking-widest">
            Out of Stock
          </span>
        )}

        {/* Quick Add To Cart Button on Hover */}
        <div className="absolute bottom-3 left-3 right-3 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hidden sm:block">
          <button
            id={`add-btn-grid-hover-${product.slug}`}
            disabled={outOfStock}
            onClick={() => addToCart(product)}
            className={`w-full py-2.5 bg-ink hover:bg-brand text-white text-xs font-bold rounded-lg shadow-md transition-colors duration-200 flex items-center justify-center space-x-2 ${
              outOfStock ? 'opacity-50 cursor-not-allowed bg-gray-300 hover:bg-gray-300' : ''
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>ADD TO CART</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px] text-gray-400 font-medium uppercase tracking-wider">
            {product.brand ? (
              <span>{product.brand}</span>
            ) : (
              <span>Lucana</span>
            )}
            {product.sub_category && (
              <span className="bg-gray-50 px-2 py-0.5 rounded-full text-gray-500">{product.sub_category}</span>
            )}
          </div>

          <Link
            to={`/product/${product.slug}`}
            className="block font-sans font-semibold text-sm text-gray-900 hover:text-gray-950 transition-colors duration-150 line-clamp-1"
          >
            {product.name}
          </Link>

          {/* Rating */}
          <div className="flex items-center space-x-1">
            <div className="flex items-center text-amber-500" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${i < Math.floor(ratingValue) ? 'fill-current' : 'text-gray-200'}`}
                />
              ))}
            </div>
            <span className="text-[11px] font-semibold text-gray-600">{rating}</span>
            <span className="text-[11px] text-gray-400">({reviewsCount})</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-50">
          {/* Price */}
          <div className="flex items-baseline space-x-1.5">
            <span className="text-sm sm:text-base font-bold text-gray-900">{formatPrice(activePrice)}</span>
            {discounted && (
              <span className="text-xs text-gray-400 line-through">{formatPrice(basePrice)}</span>
            )}
          </div>

          {/* Mobile direct add-to-cart button */}
          <button
            id={`add-btn-grid-mobile-${product.slug}`}
            disabled={outOfStock}
            onClick={() => addToCart(product)}
            className={`p-2 bg-gray-100 hover:bg-ink hover:text-white rounded-lg text-gray-700 transition-all duration-200 sm:hidden ${
              outOfStock ? 'opacity-50 cursor-not-allowed text-gray-300 hover:bg-gray-100' : ''
            }`}
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

/** Neutral placeholder shown for products in sections that aren't stocked yet. */
const ProductCardSkeleton: React.FC<{ viewMode: 'grid' | 'list' }> = ({ viewMode }) => {
  const comingSoonLabel = (
    <div className="relative z-10 text-center px-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400">Coming soon</p>
      <p className="text-[10px] font-medium text-gray-300 mt-1">Soon to be added</p>
    </div>
  );

  if (viewMode === 'list') {
    return (
      <div className="flex flex-col sm:flex-row bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="relative w-full sm:w-64 h-48 bg-gray-50 flex-shrink-0 flex items-center justify-center">
          <span className="absolute inset-0 bg-gray-100 animate-pulse" />
          {comingSoonLabel}
        </div>
        <div className="p-6 flex-1 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="h-2.5 w-24 bg-gray-100 animate-pulse" />
            <div className="h-5 w-2/3 bg-gray-100 animate-pulse" />
            <div className="h-2.5 w-1/3 bg-gray-100 animate-pulse" />
            <div className="h-2.5 w-full bg-gray-100 animate-pulse" />
            <div className="h-2.5 w-5/6 bg-gray-100 animate-pulse" />
          </div>
          <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between">
            <div className="h-5 w-20 bg-gray-100 animate-pulse" />
            <div className="h-8 w-24 bg-gray-100 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="relative aspect-square w-full bg-gray-50 flex items-center justify-center">
        <span className="absolute inset-0 bg-gray-100 animate-pulse" />
        {comingSoonLabel}
      </div>
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="h-2.5 w-1/3 bg-gray-100 animate-pulse" />
          <div className="h-3.5 w-3/4 bg-gray-100 animate-pulse" />
          <div className="h-2.5 w-1/2 bg-gray-100 animate-pulse" />
        </div>
        <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
          <div className="h-3.5 w-16 bg-gray-100 animate-pulse" />
          <div className="h-7 w-7 bg-gray-100 animate-pulse" />
        </div>
      </div>
    </div>
  );
};
