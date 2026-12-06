
const initialReports = [
    {
        id: 1,
        title: "حفرة كبيرة في منتصف الطريق",
        category: "الطرق",
        governorate: "دمشق",
        location: "شارع الثورة - دمشق",
        status: "قيد المعالجة",
        date: "منذ ساعتين",
        description: "وجود حفرة كبيرة تسبب خطراً على السيارات والمارة.",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455"
    },
    {
        id: 2,
        title: "إنارة الشارع لا تعمل",
        category: "الإنارة",
        governorate: "دمشق",
        location: "المزة - دمشق",
        status: "جديد",
        date: "منذ 5 ساعات",
        description: "الشارع مظلم تماماً خلال الليل بسبب تعطل أعمدة الإنارة.",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455"
    },
    {
        id: 3,
        title: "تراكم النفايات في الحي",
        category: "النظافة",
        governorate: "ريف دمشق",
        location: "جرمانا - ريف دمشق",
        status: "تم الحل",
        date: "أمس",
        description: "تراكم النفايات وعدم جمعها منذ عدة أيام.",
        image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b"
    },
    {
        id: 4,
        title: "تسرب مياه من أحد الأنابيب",
        category: "المياه",
        governorate: "دمشق",
        location: "ركن الدين - دمشق",
        status: "قيد المعالجة",
        date: "منذ يومين",
        description: "تسرب مستمر للمياه في الشارع وهدر كبير للمياه.",
        image: "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2"
    },
    {
        id: 5,
        title: "إشارة المرور معطلة",
        category: "المرور",
        governorate: "دمشق",
        location: "ساحة الأمويين - دمشق",
        status: "جديد",
        date: "منذ 3 ساعات",
        description: "إشارة المرور لا تعمل مما يسبب ازدحاماً وخطراً على السيارات.",
        image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000"
    }
];

export const getReports = () => {
    const savedReports = localStorage.getItem('balagh-reports');

    if (savedReports) {
        const parsedReports = JSON.parse(savedReports);

        const updatedReports = parsedReports.map((report) => ({
            ...report,
            governorate: report.governorate ||
                (report.location.includes('ريف دمشق') ? 'ريف دمشق' :
                    report.location.includes('دمشق') ? 'دمشق' : '')
        }));

        localStorage.setItem('balagh-reports', JSON.stringify(updatedReports));

        return updatedReports;
    }

    localStorage.setItem('balagh-reports', JSON.stringify(initialReports));
    return initialReports;
};
export const saveReports = (reports) => {
    localStorage.setItem('balagh-reports', JSON.stringify(reports));
};