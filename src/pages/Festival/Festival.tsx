
import { Link } from "react-router-dom";
import "./Festival.scss";


export default function Festival() {
    const films = [
        {
            img: "https://res.cloudinary.com/dfzpwkldb/image/upload/v1765357382/Festival_2_oki9fc.png",
            title: "Liên hoan phim Châu Âu tại Trung tâm Chiếu phim Quốc gia",
            desc: "Từ 14–27.11.2024, Liên hoan phim Châu Âu (EUFF) bởi Phái đoàn EU tại Việt Nam, hợp tác cùng các Đại sứ quán và viện văn hoá của các Quốc gia Thành viên EU...",
            time: "14:57 12/11/2024",
        },
        {
            img: "https://res.cloudinary.com/dfzpwkldb/image/upload/v1765357382/Festival_2_oki9fc.png",
            title: "Liên hoan phim Châu Âu tại Trung tâm Chiếu phim Quốc gia",
            desc: "Từ 14–27.11.2024, Liên hoan phim Châu Âu (EUFF) bởi Phái đoàn EU tại Việt Nam, hợp tác cùng các Đại sứ quán và viện văn hoá của các Quốc gia Thành viên EU...",
            time: "14:57 12/11/2024",
        },
        {
            img: "https://res.cloudinary.com/dfzpwkldb/image/upload/v1765357382/Festival_2_oki9fc.png",
            title: "Liên hoan phim Châu Âu tại Trung tâm Chiếu phim Quốc gia",
            desc: "Từ 14–27.11.2024, Liên hoan phim Châu Âu (EUFF) bởi Phái đoàn EU tại Việt Nam, hợp tác cùng các Đại sứ quán và viện văn hoá của các Quốc gia Thành viên EU...",
            time: "14:57 12/11/2024",
        },
        {
            img: "https://res.cloudinary.com/dfzpwkldb/image/upload/v1765357382/Festival_2_oki9fc.png",
            title: "Liên hoan phim Châu Âu tại Trung tâm Chiếu phim Quốc gia",
            desc: "Từ 14–27.11.2024, Liên hoan phim Châu Âu (EUFF) bởi Phái đoàn EU tại Việt Nam, hợp tác cùng các Đại sứ quán và viện văn hoá của các Quốc gia Thành viên EU...",
            time: "14:57 12/11/2024",
        },
        {
            img: "https://res.cloudinary.com/dfzpwkldb/image/upload/v1765357382/Festival_2_oki9fc.png",
            title: "Liên hoan phim Châu Âu tại Trung tâm Chiếu phim Quốc gia",
            desc: "Từ 14–27.11.2024, Liên hoan phim Châu Âu (EUFF) bởi Phái đoàn EU tại Việt Nam, hợp tác cùng các Đại sứ quán và viện văn hoá của các Quốc gia Thành viên EU...",
            time: "14:57 12/11/2024",
        },
        {
            img: "https://res.cloudinary.com/dfzpwkldb/image/upload/v1765357382/Festival_2_oki9fc.png",
            title: "Liên hoan phim Châu Âu tại Trung tâm Chiếu phim Quốc gia",
            desc: "Từ 14–27.11.2024, Liên hoan phim Châu Âu (EUFF) bởi Phái đoàn EU tại Việt Nam, hợp tác cùng các Đại sứ quán và viện văn hoá của các Quốc gia Thành viên EU...",
            time: "14:57 12/11/2024",
        },
    ];

    return (
        <div>


            {/* Banner đầu trang */}
            <img
                src="https://res.cloudinary.com/dfzpwkldb/image/upload/v1765356837/Festival_1_opwyz5.png"
                alt="Festival Banner"
                className="festival-banner"
            />

            {/* Danh sách phim */}
            <div className="film-list">
                {films.map((f, i) => (
                    <div className="film-item" key={i}>
                        <Link to={`/festivalDetail/${i}`}>
                            <img className="film-thumb" src={f.img} alt={f.title} />
                        </Link>

                        <div className="film-content">
                            <div className="film-header">
                                <Link to={`/festivalDetail/${i}`}>
                                    <h3 className="film-title">{f.title}</h3>
                                </Link>
                                <span className="film-time">{f.time}</span>
                            </div>

                            <p className="film-desc">{f.desc}</p>
                        </div>
                    </div>
                ))}

                {/* Pagination buttons */}
                <div className="pagination">
                    <button className="btn-outline">Quay lại</button>
                    <button className="btn-primary">Tiếp theo</button>
                </div>
            </div>


        </div>
    );
}
