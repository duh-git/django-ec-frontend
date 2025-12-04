/* eslint-disable react-hooks/exhaustive-deps */
// eslint-disable-next-line no-unused-vars
import React, { useState, useMemo, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import ProductCard from "../components/ProductCard";
import { apiService } from "../services/api";
import { userProfile } from "../data/mockData";

const CatalogPage = () => {
  const { categorySlug, subcategorySlug } = useParams();
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState("name");
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get("search") || "";

  // Находим текущую категорию и подкатегорию из URL
  const currentCategory = categories.find((cat) => cat.slug === categorySlug);
  const currentSubcategory = categories.find(
    (sub) => sub.slug === subcategorySlug
  );

  // Загрузка категорий при монтировании
  useEffect(() => {
    loadCategories();
  }, []);

  // Загрузка продуктов при изменении категории или фильтров
  useEffect(() => {
    loadProducts();
  }, [
    categorySlug,
    subcategorySlug,
    sortBy,
    priceRange,
    inStockOnly,
    selectedBrands,
    searchQuery,
  ]);

  useEffect(() => {
    loadCategories();
    loadBrands();
  }, []);

  const loadCategories = async () => {
    try {
      const categoriesData = await apiService.getAllCategories();
      setCategories(categoriesData);
    } catch (err) {
      setError("Ошибка загрузки категорий");
      console.error("Error loading categories:", err);
    }
  };
  const loadBrands = async () => {
    try {
      const brandsData = await apiService.getBrands();
      setBrands(brandsData);
    } catch (err) {
      console.error("Error loading brands:", err);
    }
  };

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const params = {
        ordering: getOrderingParam(sortBy),
        price_min: priceRange[0],
        price_max: priceRange[1],
        is_available: inStockOnly ? "true" : undefined,
      };

      if (searchQuery) {
        params.search = searchQuery;
      }

      // Добавляем фильтрацию по брендам
      if (selectedBrands.length > 0) {
        params.brand = selectedBrands.join(",");
      }

      // Добавляем фильтрацию по категории
      if (currentSubcategory) {
        params.category = currentSubcategory.id;
      } else if (currentCategory) {
        params.category = currentCategory.id;
      }

      const productsData = await apiService.getProducts(params);
      setProducts(productsData.results || productsData);
    } catch (err) {
      setError("Ошибка загрузки товаров");
      console.error("Error loading products:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const getOrderingParam = (sort) => {
    switch (sort) {
      case "price-asc":
        return "price";
      case "price-desc":
        return "-price";
      case "name":
      default:
        return "name";
    }
  };

  const handleCategoryClick = (category) => {
    if (currentCategory?.id === category.id) {
      navigate("/catalog");
    } else {
      navigate(`/catalog/${category.slug}`);
    }
  };

  const handleBrandToggle = (brandId) => {
    setSelectedBrands((prev) =>
      prev.includes(brandId)
        ? prev.filter((id) => id !== brandId)
        : [...prev, brandId]
    );
  };
  const resetBrands = () => {
    setSelectedBrands([]);
  };

  const handleSubcategoryClick = (subcategory) => {
    if (currentSubcategory?.id === subcategory.id) {
      navigate(`/catalog/${currentCategory.slug}`);
    } else {
      navigate(`/catalog/${currentCategory.slug}/${subcategory.slug}`);
    }
  };

  const resetFilters = () => {
    setSortBy("name");
    setPriceRange([0, 100000]);
    setInStockOnly(false);
    setSelectedBrands([]);
  };

  const resetAll = () => {
    navigate("/catalog");
    resetFilters();
  };

  // Функция для построения дерева категорий
  const buildCategoryTree = (categories) => {
    const categoryMap = {};
    const rootCategories = [];

    // Создаем карту категорий
    categories.forEach((category) => {
      categoryMap[category.id] = { ...category, children: [] };
    });

    // Строим дерево
    categories.forEach((category) => {
      if (category.parent) {
        const parent = categoryMap[category.parent];
        if (parent) {
          parent.children.push(categoryMap[category.id]);
        }
      } else {
        rootCategories.push(categoryMap[category.id]);
      }
    });

    return rootCategories;
  };

  const categoryTree = buildCategoryTree(categories);

  // Подсчет количества продуктов в категории
  // eslint-disable-next-line no-unused-vars
  const getProductCount = (category) => {
    // В реальном приложении нужно получать это с API
    // Здесь используем примерное значение
    return (
      category.children?.reduce(
        (sum, child) => sum + (child.productCount || 0),
        0
      ) || 0
    );
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header
          userProfile={userProfile}
          cartItemsCount={0}
          onProfileClick={() => {}}
          onCartClick={() => {}}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">{error}</h1>
          <button
            onClick={loadCategories}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Повторить попытку
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        userProfile={userProfile}
        cartItemsCount={0}
        onProfileClick={() => {}}
        onCartClick={() => {}}
      />

      {/* Основная навигация */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            <Navigation />
          </div>
        </div>
      </div>

      {/* Хлебные крошки */}
      <nav
        className="bg-white border-b border-gray-200"
        aria-label="Хлебные крошки"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <ol className="flex items-center space-x-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                >
                  Главная
                </Link>
              </li>
              <li className="flex items-center">
                <span className="text-gray-400 mx-2">/</span>
                <Link
                  to="/catalog"
                  className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                >
                  Каталог
                </Link>
              </li>
              {currentCategory && (
                <>
                  <li className="flex items-center">
                    <span className="text-gray-400 mx-2">/</span>
                    <button
                      onClick={() => handleCategoryClick(currentCategory)}
                      className={`text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded ${
                        !currentSubcategory ? "text-gray-900 font-medium" : ""
                      }`}
                    >
                      {currentCategory.name}
                    </button>
                  </li>
                  {currentSubcategory && (
                    <li className="flex items-center">
                      <span className="text-gray-400 mx-2">/</span>
                      <button
                        onClick={() =>
                          handleSubcategoryClick(currentSubcategory)
                        }
                        className="text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                        aria-current="page"
                      >
                        {currentSubcategory.name}
                      </button>
                    </li>
                  )}
                </>
              )}
            </ol>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Боковая панель - Категории и фильтры */}
          <aside
            className="lg:w-80 flex-shrink-0"
            aria-label="Фильтры и категории"
          >
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
              {/* Заголовок и кнопка сброса */}
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Фильтры</h2>
                {(currentCategory ||
                  priceRange[0] > 0 ||
                  priceRange[1] < 100000 ||
                  inStockOnly ||
                  sortBy !== "name") && (
                  <button
                    onClick={resetAll}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                  >
                    Сбросить все
                  </button>
                )}
              </div>

              {/* Категории */}
              <section aria-labelledby="categories-heading">
                <h3
                  id="categories-heading"
                  className="text-md font-semibold text-gray-900 mb-4"
                >
                  Категории
                </h3>
                <nav aria-label="Категории товаров">
                  <ul className="space-y-2">
                    {categoryTree.map((category) => (
                      <li key={category.id}>
                        <button
                          onClick={() => handleCategoryClick(category)}
                          className={`w-full text-left px-3 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            currentCategory?.id === category.id
                              ? "bg-blue-50 text-blue-700 font-medium"
                              : "text-gray-700 hover:bg-gray-100"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{category.name}</span>
                            <span className="text-gray-400 text-sm">
                              {/* ({getProductCount(category)}) */}
                            </span>
                          </div>
                        </button>

                        {/* Подкатегории */}
                        {currentCategory?.id === category.id &&
                          category.children.length > 0 && (
                            <ul
                              className="ml-6 mt-2 space-y-1"
                              aria-label={`Подкатегории ${category.name}`}
                            >
                              {category.children.map((subcategory) => (
                                <li key={subcategory.id}>
                                  <button
                                    onClick={() =>
                                      handleSubcategoryClick(subcategory)
                                    }
                                    className={`w-full text-left px-3 py-1 rounded text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                      currentSubcategory?.id === subcategory.id
                                        ? "text-blue-600 font-medium bg-blue-50"
                                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                                    }`}
                                  >
                                    <div className="flex items-center justify-between">
                                      <span>{subcategory.name}</span>
                                      <span className="text-gray-400 text-xs">
                                        {/* ({subcategory.productCount || 0}) */}
                                      </span>
                                    </div>
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                      </li>
                    ))}
                  </ul>
                </nav>
              </section>

              {/* Фильтры по брендам */}
              <section aria-labelledby="brands-filter-heading">
                <h3
                  id="brands-filter-heading"
                  className="text-md font-semibold text-gray-900 mb-4"
                >
                  Бренды
                </h3>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {brands.map((brand) => (
                    <label
                      key={brand.id}
                      className="flex items-center space-x-3 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand.id)}
                        onChange={() => handleBrandToggle(brand.id)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        {brand.name}
                      </span>
                    </label>
                  ))}
                </div>
                {selectedBrands.length > 0 && (
                  <button
                    onClick={resetBrands}
                    className="mt-2 text-sm text-blue-600 hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                  >
                    Сбросить бренды
                  </button>
                )}
              </section>

              {/* Фильтр по цене */}
              <section aria-labelledby="price-filter-heading">
                <h3
                  id="price-filter-heading"
                  className="text-md font-semibold text-gray-900 mb-4"
                >
                  Цена, ₽
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <label htmlFor="min-price" className="sr-only">
                        Минимальная цена
                      </label>
                      <input
                        id="min-price"
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) =>
                          setPriceRange([Number(e.target.value), priceRange[1]])
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0"
                        min="0"
                        max="100000"
                      />
                    </div>
                    <span className="text-gray-500">-</span>
                    <div className="flex-1">
                      <label htmlFor="max-price" className="sr-only">
                        Максимальная цена
                      </label>
                      <input
                        id="max-price"
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) =>
                          setPriceRange([priceRange[0], Number(e.target.value)])
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="100000"
                        min="0"
                        max="100000"
                      />
                    </div>
                  </div>
                  <div className="px-1">
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      step="1000"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], Number(e.target.value)])
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>0 ₽</span>
                    <span>100 000 ₽</span>
                  </div>
                </div>
              </section>

              {/* Фильтр по наличию */}
              <section aria-labelledby="stock-filter-heading">
                <h3
                  id="stock-filter-heading"
                  className="text-md font-semibold text-gray-900 mb-4"
                >
                  Наличие
                </h3>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">
                    Только в наличии
                  </span>
                </label>
              </section>

              {/* Кнопка сброса фильтров */}
              {(priceRange[0] > 0 || priceRange[1] < 100000 || inStockOnly) && (
                <button
                  onClick={resetFilters}
                  className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                >
                  Сбросить фильтры
                </button>
              )}
            </div>
          </aside>

          {/* Основной контент */}
          <div className="flex-1">
            {/* Заголовок и сортировка */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    {currentSubcategory
                      ? currentSubcategory.name
                      : currentCategory
                      ? currentCategory.name
                      : "Весь каталог"}
                  </h1>
                  <p className="text-gray-600 mt-1">
                    {isLoading ? "Загрузка..." : `${products.length} товаров`}
                    {currentSubcategory &&
                      ` в категории "${currentSubcategory.name}"`}
                    {currentCategory &&
                      !currentSubcategory &&
                      ` в категории "${currentCategory.name}"`}
                  </p>
                </div>

                <div className="flex items-center space-x-4">
                  <label
                    htmlFor="sort"
                    className="text-sm font-medium text-gray-700 whitespace-nowrap"
                  >
                    Сортировка:
                  </label>
                  <select
                    id="sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="name">По названию</option>
                    <option value="price-asc">По цене (возрастание)</option>
                    <option value="price-desc">По цене (убывание)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Индикатор загрузки */}
            {isLoading && (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Загрузка товаров...</p>
              </div>
            )}

            {/* Сетка товаров */}
            {!isLoading && products.length > 0 ? (
              <section aria-label="Список товаров">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={(product) =>
                        console.log(`Added ${product.name} to cart`)
                      }
                    />
                  ))}
                </div>
              </section>
            ) : (
              !isLoading && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                  <div className="text-gray-400 mb-4">
                    <svg
                      className="w-16 h-16 mx-auto"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Товары не найдены
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Попробуйте изменить параметры фильтрации или выбрать другую
                    категорию
                  </p>
                  <button
                    onClick={resetAll}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Сбросить все фильтры
                  </button>
                </div>
              )
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CatalogPage;
