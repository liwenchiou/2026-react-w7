import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchAllProducts } from '../store/slices/productSlice';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';


function HomePage() {
  const dispatch = useDispatch();
  const { productsAll, loading } = useSelector((state) => ({
    productsAll: state.product.productsAll,
    loading: state.product.loading,
  }));

  useEffect(() => {
    // Fetch all products for the featured section
    dispatch(fetchAllProducts());
  }, [dispatch]);

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-primary text-white text-center py-5">
        <div className="container">
          <h1 className="display-4 fw-bold mb-4">高品質 React 模板</h1>
          <p className="lead mb-4">使用我們乾淨且可重複使用的程式碼，更快地建立您的下一個專案。</p>
          <Link to="/products" className="btn btn-light text-primary fw-bold py-2 px-4 rounded-pill">
            瀏覽模板
          </Link>
        </div>
      </div>

      {/* Featured Products Carousel */}
      <div className="container py-5">
        <h2 className="display-5 fw-bold text-center mb-5">特色產品</h2>
        {loading === 'pending' ? (
          <div className="text-center">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">載入中...</span>
            </div>
          </div>
        ) : (
          <Swiper
            modules={[Navigation]}
            spaceBetween={30}
            slidesPerView={3}
            navigation
            loop={true}
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 30 },
              1024: { slidesPerView: 3, spaceBetween: 30 },
            }}
          >
            {productsAll.map((product) => (
              <SwiperSlide key={product.id}>
                <div className="card shadow-sm h-100">
                  <img src={product.imageUrl} alt={product.title} className="card-img-top" style={{ height: '200px', objectFit: 'cover' }} />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-semibold">{product.title}</h5>
                    <p className="card-text flex-grow-1">${product.price}</p>
                    <Link to="/products" className="btn btn-primary mt-auto">
                      查看詳細資料
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>

      {/* Advantages Section */}
      <div className="bg-light py-5">
        <div className="container">
          <h2 className="display-5 fw-bold text-center mb-5">為什麼選擇 CodeBloom？</h2>
          <div className="row text-center">
            <div className="col-md-4 mb-4">
              <h3 className="h4 fw-semibold mb-2">高品質程式碼</h3>
              <p>我們的模板採用最佳實踐編寫，確保程式碼乾淨、可讀且可維護。</p>
            </div>
            <div className="col-md-4 mb-4">
              <h3 className="h4 fw-semibold mb-2">即時下載</h3>
              <p>立即存取您購買的模板，並立即開始建立您的專案。</p>
            </div>
            <div className="col-md-4 mb-4">
              <h3 className="h4 fw-semibold mb-2">優質支援</h3>
              <p>我們提供全面的文件和支援，以協助您解決任何問題。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
