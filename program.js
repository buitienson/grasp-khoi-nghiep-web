// Trang Chương trình. SESSIONS: [tên buổi, việc làm trong buổi, ảnh]
const SESSIONS=[
['Vấn đề của khách hàng','Lập nhóm, chọn dự án, tập phỏng vấn.','01-khach-hang'],
['Bằng chứng và lựa chọn ý tưởng','Kể lại chuyện của khách, chọn một ý tưởng.','00-trang-chu'],
['Bản mẫu và phạm vi MVP','Dựng bản mẫu bằng giấy, mô hình, màn hình giả.','02-san-pham'],
['Thử nghiệm với người dùng','Đưa bản mẫu cho người lạ dùng thử.','05-doi-moi'],
['Mô hình doanh thu','Đặt giá, chọn kênh bán, tính điểm hòa vốn.','03-doanh-thu'],
['Nhu cầu vốn và tài sản trí tuệ','Tính số vốn cần, bảo hộ tên và tác phẩm.','phong/3-goi-von'],
['Pitch deck và hỏi đáp','Dựng 10 trang slide, luyện trong phòng Pitching.','phong/2-hoi-truong'],
['Trình bày cuối khóa','Ba phút trên sân khấu, trước hội đồng.','04-goi-von']];
const ROOMS=[['1-hackathon','Sân khấu hackathon'],['2-hoi-truong','Hội trường'],['3-goi-von','Phòng gọi vốn'],['4-dien-gia','Trên bục']];
// Khóa cơ bản: [tên buổi, các bài trong LESSONS]
const BUOI=[['Nhập môn khởi nghiệp',[16]],['Xác định vấn đề của khách hàng',[0]],['Kỹ thuật phỏng vấn khách hàng',[1]],['Đánh giá bằng chứng và ra quyết định',[2]],['Xác định phạm vi MVP',[3]],['Thử nghiệm và đo lường',[4,5]],['Mô hình kinh doanh',[17]],['Định giá và điểm hòa vốn',[6]],['Kênh bán hàng và khách hàng đầu tiên',[7]],['Dòng tiền và nguồn vốn',[8,9]],['Pháp lý và sở hữu trí tuệ',[11,14]],['Trình bày dự án',[10]]];
const ORD=BUOI.flatMap(x=>x[1]),soBuoi=i=>BUOI.findIndex(x=>x[1].includes(i))+1;
