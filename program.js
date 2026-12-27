// Nội dung trang Chương trình đào tạo. Sửa chữ ở đây, không cần đụng tới index.html.
// SESSIONS: [tên buổi, việc trên lớp, việc giữa hai buổi, số thứ tự bài trực tuyến, sản phẩm nộp]
const SESSIONS=[
['Vấn đề của khách hàng','Lập nhóm, chọn dự án, viết câu mô tả vấn đề, tập phỏng vấn theo cặp.','Phỏng vấn 5 người ngoài nhóm.',[1,2],'Câu mô tả vấn đề, kịch bản phỏng vấn'],
['Bằng chứng và lựa chọn ý tưởng','Lập bản đồ đồng cảm từ lời khách hàng, so sánh các ý tưởng theo mức khả thi và tác động.','Phỏng vấn thêm 5 người.',[3],'Bản đồ đồng cảm, ý tưởng được chọn và lý do'],
['Bản mẫu và phạm vi MVP','Dựng bản mẫu bằng giấy, mô hình hoặc màn hình giả, chọn tính năng cần giữ.','Hoàn thiện bản mẫu để người khác dùng thử.',[4],'Bản mẫu, danh sách tính năng giữ và bỏ'],
['Thử nghiệm với người dùng','Viết giả thuyết, chọn chỉ số và ngưỡng, các nhóm thử chéo sản phẩm của nhau.','Thử với 5 người ngoài nhóm.',[5,6],'Bảng kết quả thử, quyết định giữ, sửa hoặc đổi hướng'],
['Mô hình doanh thu','Lập mô hình kinh doanh một trang, tính giá bán, điểm hòa vốn và chi phí có khách.','Thử một mức giá và một kênh bán với khách thật.',[7,8,9],'Mô hình kinh doanh một trang, bảng giá và hòa vốn'],
['Nhu cầu vốn và tài sản trí tuệ','Tính số vốn theo cột mốc, đọc bảng cổ phần, xác định quyền tác giả và nhãn hiệu của sản phẩm văn hóa.','Lập danh mục tài sản trí tuệ của dự án.',[10,12,15],'Số vốn gắn với cột mốc, danh mục tài sản trí tuệ'],
['Pitch deck và hỏi đáp','Dựng bộ slide 10 trang, luyện bài nói 60 giây và 3 phút, trả lời câu hỏi của nhà đầu tư.','Luyện trong phòng Pitching, trình bày với 3 người ngoài nhóm.',[11],'Bộ slide, danh sách câu hỏi khó và câu trả lời'],
['Trình bày cuối khóa','Mỗi nhóm trình bày 3 phút, hỏi đáp 5 phút trước hội đồng, nhận nhận xét theo từng tiêu chí.','Thực hiện kế hoạch 90 ngày.',[],'Hồ sơ dự án hoàn chỉnh, kế hoạch 90 ngày']];
const OUTCOMES=['Mô tả vấn đề bằng lời của khách hàng, có bằng chứng từ 10 cuộc phỏng vấn.','Làm bản mẫu chi phí thấp và thử với 5 người ngoài nhóm.','Tính giá bán, điểm hòa vốn và số vốn cần, ghi rõ từng giả định.','Nhận biết phần nào của sản phẩm được bảo hộ quyền tác giả, nhãn hiệu.','Trình bày dự án trong 3 phút và trả lời câu hỏi bằng số liệu của nhóm.'];
// PITCH: năm bước luyện theo chu trình GRASP
const PITCH=[['G','Khơi gợi','Xem bài pitch mẫu 60 giây, ghi lại chỗ khán giả mất chú ý.'],
['R','Dự đoán','Ước thời lượng từng trang và viết ra câu hỏi khó nhất có thể gặp.'],
['A','Luyện nói','Nói theo đồng hồ 30 giây, 60 giây hoặc 3 phút, trong năm bối cảnh từ lớp học đến phòng gọi vốn.'],
['S','Đọc bằng chứng','Xem thời lượng, nhịp nói, quãng nghỉ. Sau đó trình bày trực tiếp với 3 người ngoài nhóm và ghi lại câu họ hỏi.'],
['P','Kết nối','Trả lời ba vai giám khảo, sửa bộ slide, nói lại và so sánh hai lần luyện.']];
// CRIT: [tiêu chí, mức đạt, mức tốt]
const CRIT=[['Vấn đề','Có phỏng vấn, trích đúng lời khách hàng','Nêu được điều bất ngờ mà nhóm học được từ khách hàng'],
['Kiểm chứng','Thử với 5 người ngoài nhóm, có ghi nhận','Sửa sản phẩm theo kết quả, nêu được chỉ số quyết định'],
['Mô hình kinh doanh','Có giá, điểm hòa vốn, giả định ghi rõ','Có kế hoạch kiểm tra từng giả định còn lại'],
['Trình bày','Đúng giờ, đủ vấn đề, giải pháp, bằng chứng, đề nghị','Trả lời câu hỏi bằng số liệu của nhóm'],
['Làm việc nhóm','Có phân công và nhật ký quyết định','Ghi lại được cách nhóm xử lý bất đồng']];
const BASIS=[['Đề cương I-Corps vùng, Đại học George Mason (Mỹ)','48 giờ, 20 cuộc phỏng vấn, các nhóm báo cáo ở từng buổi. Tham khảo cách chia giờ và nhịp báo cáo.','https://icorps.gmu.edu/wp-content/uploads/2025/03/Abridged-Mason-I-Corps-Regional-Course-Syllabus_new.pdf'],
['Creative Enterprise Toolkit, Nesta (Anh)','Sáu buổi, mỗi buổi 3 giờ, dành cho người làm nghề sáng tạo. Học viên trình bày lại ý tưởng nhiều lần trong khóa.','https://www.nesta.org.uk/toolkit/creative-enterprise-toolkit/'],
['Tiêu chí New Venture Championship, Đại học Oregon (Mỹ)','Vòng 60 giây không dùng slide, góp ý riêng cho từng đội sau phần trình bày. Tham khảo tiêu chí và bài nói ngắn.','https://business.uoregon.edu/files/media/web-nvc-judging-criteria-by-event.pdf'],
['Hướng dẫn Demo Day, Y Combinator (Mỹ)','Luyện lặp lại trước người góp ý thẳng, hoặc tự ghi hình để xem lại. Tham khảo cách luyện nói.','https://www.ycombinator.com/blog/guide-to-demo-day-pitches/'],
['Khung năng lực khởi nghiệp EntreComp, Ủy ban châu Âu','15 năng lực trong ba nhóm. Tham khảo khi viết kết quả học tập.','https://joint-research-centre.ec.europa.eu/projects-and-activities/education-and-training/key-competences-lifelong-learning/entrecomp-entrepreneurship-competence-framework/competence-areas-and-learning-progress_en'],
['Quyết định 336/QĐ-TTg ngày 25/02/2026','Mục tiêu đến năm 2030: 85% sinh viên hoàn thành học phần khởi nghiệp hoặc dự ít nhất một khóa kỹ năng khởi nghiệp.','']];
