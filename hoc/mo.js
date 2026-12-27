// Buổi đã mở ở trình phát này; buổi chưa có trong danh sách thì về bài đọc trên trang chủ.
const DS_MO=[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],BAI_DOC=[0,17,1,2,3,4,5,18,7,8,9,12,11],lk=n=>DS_MO.includes(n)?`?b=${n}`:`../index.html#bai-${BAI_DOC[n]}`;
