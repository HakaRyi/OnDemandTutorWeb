export const searchTutors = async (filters) => {
    return {
        tutors: [
            {
                id: 1,
                name: 'Nguyễn Văn A',
                avatar: '/assets/images/tutor1.jpg',
                tagline: 'Sinh viên năm 3, ĐH Sư phạm',
                rating: 4.9,
                reviews: 48,
                subjects: ['Toán', 'Lý'],
                location: 'Quận 1',
                fee: 250000,
            },
            {
                id: 2,
                name: 'Trần Thị B',
                avatar: '/assets/images/tutor2.jpg',
                tagline: 'Giáo viên Toán cấp 3',
                rating: 5.0,
                reviews: 30,
                subjects: ['Toán', 'Văn'],
                location: 'Bình Thạnh',
                fee: 300000,
            },
        ],
        total: 2,
    };
};
