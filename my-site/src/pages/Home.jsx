import { useOutletContext, Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Menu from "./Menu";
export default function Home() {
  const { items } = useOutletContext();
  return (
    <>
      {items.length > 0 && (
        <section className="hero">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
          >
            {items.slice(0, 4).map((p) => (
              <SwiperSlide key={p.id}>
                <div className="banner">
                  <div className="feature-copy">
                    <span className="tag">МЕНЮ РЕСТОРАНА</span>
                    <h1>{p.title}</h1>
                    <p>{p.description}</p>
                    <Link className="btn" to={"/menu/" + p.id}>
                      Посмотреть блюдо ↗
                    </Link>
                  </div>
                  <img className="feature-photo" src={p.image} alt={p.title} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>
      )}
      <Menu />
    </>
  );
}
