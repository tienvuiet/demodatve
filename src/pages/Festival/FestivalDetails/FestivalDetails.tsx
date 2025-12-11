
import { useParams } from "react-router-dom"
import "./FestivalDetails.scss"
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
export default function FestivalDetails() {
    const { id } = useParams();
    const festivalDetail = films[Number(id)]
    if (!festivalDetail) return <h2>Không có dữ liệu </h2>
    return (
        <div>
            <div className="festivalPage">

                {/* --- TEXT CONTENT --- */}
                <div className="contentWrapper">

                    <h2 className="title">
                        {festivalDetail.title}
                    </h2>


                    <p className="desc">
                        Từ 14–27.11.2024, Liên hoan phim Châu Âu (EUFF) bởi Phái đoàn EU tại Việt Nam, hợp tác cùng các Đại sứ quán và viện văn hóa của các Quốc gia Thành viên EU, cùng khách mời đặc biệt Đại sứ quán Ukraine tại Việt Nam sẽ diễn ra tại Trung tâm Chiếu phim Quốc gia, Hà Nội. Khai mạc Liên hoan phim sẽ được tổ chức vào 20h ngày 14/11/2024 (Thứ 5) với bộ phim “The Peasants” (Nông dân).
                    </p>

                    <p className="desc">
                        Liên hoan phim Châu Âu năm nay sẽ trình chiếu 18 bộ phim, là 18 cuộc gặp gỡ với những nhân vật đời thường trong những cảnh huống bất thường. Rong ruổi theo chân họ, khán giả sẽ được đi vào hành trình khám phá sâu thẳm nội tâm, tới những làng quê, các cung điện phong kiến, tới một thành phố mê cung, một thành phố hậu chiến, một thành phố cổ tích, và rất nhiều các khung cảnh khác. Tựa như truyền thống của điện ảnh là tấm gương phóng chiếu đời sống, các bộ phim giúp chúng ta nhìn về chính cuộc đời của mình, mơ tới chân trời khác, hay ngẫm suy về những quyết định lớn.
                    </p>

                    <p className="desc">
                        Vé mời MIỄN PHÍ tại Hà Nội sẽ được phát từ ngày 05/11/2024 tại những địa điểm dưới đây:
                        - Phái đoàn EU tại Việt Nam – Tầng 24, Tòa Tây (Sảnh Văn phòng), Trung tâm Lotte, 54 Liễu Giai, Ba Đình
                        Giờ mở cửa: 09:00–12:30; 13:30–17:00 (thứ Hai–thứ Sáu)
                        - Viện Goethe Hà Nội – 56-58-60 Nguyễn Thái Học, Ba Đình
                        Giờ mở cửa: 08:30–12:00; 13:00–18:00 (thứ Hai–thứ Sáu)
                    </p>

                    <p className="desc">
                        Mỗi khán giả được nhận bốn vé tự chọn. Khán giả khi tới nhận vé không cần đăng ký trước.
                        Thông tin về lịch chiếu, nội dung phim xem tại website chính thức: https://www.eeas.europa.eu/euff-vietnam-2024_vi?s=184
                        Đón xem các buổi chiếu diễn ra trong khuôn khổ của LHP tại Hà Nội từ 14–27.11.2024.
                    </p>
                </div>

                {/* --- BANNER IMAGE --- */}
                <div className="banner">
                    <img src={festivalDetail.img} alt="European Film Festival" />
                </div>

                {/* --- SCHEDULE IMAGE --- */}
                <div className="scheduleImg">
                    <img src={festivalDetail.img} alt="EUFF Schedule" />
                </div>
            </div>

        </div>
    )
}
