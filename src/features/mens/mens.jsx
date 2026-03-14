// CategoryPage.jsx
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductCard from "./ProductCard";

// Replace with your actual RTK Query hook
import { useGetProductsByCategoryQuery } from "../sections/productApiSlice";

const SORT_OPTIONS = [
  { label: "Position", value: "position" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Newest First", value: "newest" },
  { label: "Name A-Z", value: "name_asc" },
];

const MenCategoryPage = () => {
  const { categorySlug, subCategorySlug } = useParams();

  const [sortBy, setSortBy] = useState("position");
  const [sortAsc, setSortAsc] = useState(true);
  const [gridCols, setGridCols] = useState(3); // 3 or 4
  const [filterOpen, setFilterOpen] = useState(false);

  const { data, isLoading, error } = useGetProductsByCategoryQuery({
    category: categorySlug,
    subCategory: subCategorySlug,
    sort: sortBy,
    order: sortAsc ? "asc" : "desc",
  });

  const products = data?.data || [];
  const total = data?.total || products.length;

  // Derive page title: use subCategory if present, else category
  const pageTitle = subCategorySlug
    ? subCategorySlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : categorySlug
    ? categorySlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : "Products";

  // Breadcrumb segments
  const breadcrumbs = [
    { label: "Home", to: "/" },
    ...(categorySlug
      ? [{ label: categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1), to: `/${categorySlug}` }]
      : []),
    ...(subCategorySlug
      ? [{ label: subCategorySlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()), to: null }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* ── Page Header ── */}
      <div className="pt-10 pb-4 text-center border-b border-gray-100">
        <h1 className="text-[28px] font-semibold text-gray-900 tracking-tight capitalize mb-2">
          {pageTitle}
        </h1>

        {/* Sub-category quick links (Men · Women style) */}
        {!subCategorySlug && (
          <div className="flex items-center justify-center gap-3 text-[13px] text-gray-500">
            <Link to={`/${categorySlug}`} className="hover:text-[#ee7361] no-underline transition-colors">
              Men
            </Link>
            <span className="text-gray-300">·</span>
            <Link to={`/${categorySlug}`} className="hover:text-[#ee7361] no-underline transition-colors">
              Women
            </Link>
          </div>
        )}
      </div>

      <div className="max-w-[1280px] mx-auto px-6">
        {/* ── Breadcrumb ── */}
        <nav className="flex items-center gap-1.5 py-4 text-[12px] text-gray-400">
          {breadcrumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-[#ee7361] no-underline transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-gray-700 font-medium">{crumb.label}</span>
              )}
              {i < breadcrumbs.length - 1 && <span className="text-gray-300">›</span>}
            </span>
          ))}
        </nav>

        {/* ── Toolbar: count + filter + sort + grid toggle ── */}
        <div className="flex items-center justify-between py-3 border-b border-gray-100 mb-6">
          {/* Item count */}
          <p className="text-[13px] text-gray-500 m-0">
            {isLoading ? (
              <span className="inline-block w-28 h-3 bg-gray-200 rounded animate-pulse" />
            ) : (
              `Items 1–${Math.min(products.length, total)} of ${total}`
            )}
          </p>

          {/* Right controls */}
          <div className="flex items-center gap-4">
            {/* Filter button */}
            <button
              onClick={() => setFilterOpen((v) => !v)}
              className="flex items-center gap-1.5 text-[13px] text-gray-700 font-medium
                bg-transparent border-none cursor-pointer hover:text-[#ee7361] transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="8" y1="12" x2="16" y2="12" />
                <line x1="11" y1="18" x2="13" y2="18" />
              </svg>
              Filter
            </button>

            {/* Sort by */}
            <div className="flex items-center gap-2">
              <span className="text-[13px] text-gray-500">Sort By</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-[13px] text-gray-700 font-medium border-none outline-none
                  bg-transparent cursor-pointer hover:text-[#ee7361] appearance-none pr-4
                  bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2210%22 height=%226%22><path d=%22M0 0l5 6 5-6z%22 fill=%22%23999%22/></svg>')]
                  bg-no-repeat bg-right-center"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>

              {/* Asc / Desc toggle arrow */}
              <button
                onClick={() => setSortAsc((v) => !v)}
                className="bg-transparent border border-gray-200 rounded p-1 cursor-pointer
                  text-gray-500 hover:text-[#ee7361] hover:border-[#ee7361] transition-all"
                title={sortAsc ? "Ascending" : "Descending"}
              >
                <svg
                  width="12" height="12" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5"
                  style={{ transform: sortAsc ? "rotate(0deg)" : "rotate(180deg)", transition: "transform 0.2s" }}
                >
                  <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
              </button>
            </div>

            {/* Grid toggle: 3-col / 4-col */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setGridCols(3)}
                className={`p-1.5 rounded border transition-all cursor-pointer bg-transparent
                  ${gridCols === 3 ? "border-[#ee7361] text-[#ee7361]" : "border-gray-200 text-gray-400 hover:border-gray-400"}`}
                title="3 columns"
              >
                <svg width="14" height="14" viewBox="0 0 18 18" fill="currentColor">
                  <rect x="0" y="0" width="5" height="5" rx="1" />
                  <rect x="6.5" y="0" width="5" height="5" rx="1" />
                  <rect x="13" y="0" width="5" height="5" rx="1" />
                  <rect x="0" y="6.5" width="5" height="5" rx="1" />
                  <rect x="6.5" y="6.5" width="5" height="5" rx="1" />
                  <rect x="13" y="6.5" width="5" height="5" rx="1" />
                </svg>
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={`p-1.5 rounded border transition-all cursor-pointer bg-transparent
                  ${gridCols === 4 ? "border-[#ee7361] text-[#ee7361]" : "border-gray-200 text-gray-400 hover:border-gray-400"}`}
                title="4 columns"
              >
                <svg width="14" height="14" viewBox="0 0 22 18" fill="currentColor">
                  <rect x="0" y="0" width="4.5" height="5" rx="1" />
                  <rect x="5.8" y="0" width="4.5" height="5" rx="1" />
                  <rect x="11.7" y="0" width="4.5" height="5" rx="1" />
                  <rect x="17.5" y="0" width="4.5" height="5" rx="1" />
                  <rect x="0" y="6.5" width="4.5" height="5" rx="1" />
                  <rect x="5.8" y="6.5" width="4.5" height="5" rx="1" />
                  <rect x="11.7" y="6.5" width="4.5" height="5" rx="1" />
                  <rect x="17.5" y="6.5" width="4.5" height="5" rx="1" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* ── Loading skeletons ── */}
        {isLoading && (
          <div
            className={`grid gap-4 ${
              gridCols === 4
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
                : "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-xl overflow-hidden border border-gray-100 animate-pulse">
                <div className="bg-gray-200 aspect-[3/4]" />
                <div className="p-3 flex flex-col gap-2">
                  <div className="h-3 bg-gray-200 rounded w-1/3" />
                  <div className="h-4 bg-gray-200 rounded w-2/3" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                  <div className="h-5 bg-gray-200 rounded w-1/2 mt-1" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Error state ── */}
        {error && !isLoading && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-[14px]">Something went wrong. Please try again.</p>
          </div>
        )}

        {/* ── Empty state ── */}
        {!isLoading && !error && products.length === 0 && (
          <div className="text-center py-24">
            <svg className="mx-auto mb-4 text-gray-200" width="48" height="48" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <p className="text-gray-400 text-[14px]">No products found in this category.</p>
            <Link to="/" className="mt-3 inline-block text-[13px] text-[#ee7361] no-underline hover:underline">
              Back to Home
            </Link>
          </div>
        )}

        {/* ── Product grid ── */}
        {!isLoading && !error && products.length > 0 && (
          <div
            className={`grid gap-5 pb-16 ${
              gridCols === 4
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
                : "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {products.map((product) => (
              <ProductCard key={product._id} {...product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MenCategoryPage;