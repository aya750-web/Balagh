
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getReports } from '../data/reports';
import {
    Search,
    MapPin,
    Clock,
    ArrowUpLeft,
    Filter
} from 'lucide-react';

function Explore() {
    const [reports] = useState(getReports);

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('الكل');
    const [statusFilter, setStatusFilter] = useState('الكل');
    const [governorate, setGovernorate] = useState('الكل');
    const [sortOrder, setSortOrder] = useState('newest');

    const categories = [
        'الكل',
        'الطرق',
        'الإنارة',
        'النظافة',
        'المياه',
        'المرور'
    ];

    const governorates = [
        'الكل',
        'دمشق',
        'ريف دمشق',
        'حلب',
        'حمص',
        'حماة',
        'اللاذقية',
        'طرطوس',
        'إدلب',
        'درعا',
        'السويداء',
        'دير الزور',
        'الرقة',
        'الحسكة',
        'القنيطرة'
    ];

    // حساب إحصائيات البلاغات
    const totalReports = reports.length;

    const newReports = reports.filter(
        (report) => report.status === 'جديد'
    ).length;

    const processingReports = reports.filter(
        (report) => report.status === 'قيد المعالجة'
    ).length;

    const solvedReports = reports.filter(
        (report) => report.status === 'تم الحل'
    ).length;

    const solvedPercentage = totalReports > 0
        ? Math.round((solvedReports / totalReports) * 100)
        : 0;

    // البحث والتصفية
    const filteredReports = reports.filter((report) => {
        const matchesSearch =
            report.title.includes(search) ||
            report.location.includes(search);

        const matchesCategory =
            category === 'الكل' || report.category === category;

        const matchesStatus =
            statusFilter === 'الكل' || report.status === statusFilter;

        const matchesGovernorate =
            governorate === 'الكل' || report.governorate === governorate;

        return matchesSearch &&
            matchesCategory &&
            matchesStatus &&
            matchesGovernorate;
    });

    const sortedReports = [...filteredReports].sort((a, b) => {
        return sortOrder === 'newest'
            ? b.id - a.id
            : a.id - b.id;
    });

    const resetFilters = () => {
        setSearch('');
        setCategory('الكل');
        setStatusFilter('الكل');
        setSortOrder('newest');
    };

    return (
        <main className="explore-page">

            <section className="explore-header">
                <div>
                    <span className="section-label">
                        COMMUNITY REPORTS
                    </span>

                    <h1>
                        استكشف بلاغات <span>مدينتك.</span>
                    </h1>

                    <p>
                        تابع المشاكل الموجودة في منطقتك، واكتشف كيف يساهم
                        المجتمع في تحسين المدينة.
                    </p>
                </div>

                <div className="explore-count">
                    <strong>{filteredReports.length}</strong>
                    <span>بلاغ معروض</span>
                </div>
            </section>

            {/* لوحة الإحصائيات */}
            <section className="stats-grid">

                <div className="stat-card">
                    <span>نسبة الحل</span>

                    <strong>{solvedPercentage}%</strong>

                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{ width: `${solvedPercentage}%` }}
                        ></div>
                    </div>
                </div>

                <div className="stat-card">
                    <span>بلاغات جديدة</span>
                    <strong>{newReports}</strong>
                </div>

                <div className="stat-card">
                    <span>قيد المعالجة</span>
                    <strong>{processingReports}</strong>
                </div>

                <div className="stat-card">
                    <span>تم حلها</span>
                    <strong>{solvedReports}</strong>
                </div>

                <div className="stat-card">
                    <span>نسبة الحل</span>
                    <strong>{solvedPercentage}%</strong>
                </div>

            </section>

            <section className="explore-controls">

                <button
                    className="reset-filters"
                    onClick={resetFilters}
                >
                    <Filter size={16} />
                    إعادة ضبط الفلاتر
                </button>

                <div className="search-box">
                    <Search size={20} />

                    <input
                        type="text"
                        placeholder="ابحث عن بلاغ أو منطقة..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="sort-box">
                    <label htmlFor="report-sort">ترتيب حسب:</label>

                    <select
                        id="report-sort"
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                    >
                        <option value="newest">الأحدث أولاً</option>
                        <option value="oldest">الأقدم أولاً</option>
                    </select>
                </div>

                <div className="sort-box">
                    <label htmlFor="status-filter">حالة البلاغ:</label>

                    <select
                        id="status-filter"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="الكل">كل الحالات</option>
                        <option value="جديد">جديد</option>
                        <option value="قيد المعالجة">قيد المعالجة</option>
                        <option value="تم الحل">تم الحل</option>
                    </select>
                </div>

                <div className="sort-box">
                    <label htmlFor="governorate-filter">المحافظة:</label>

                    <select
                        id="governorate-filter"
                        value={governorate}
                        onChange={(e) => setGovernorate(e.target.value)}
                    >
                        {governorates.map((gov) => (
                            <option key={gov} value={gov}>
                                {gov === 'الكل' ? 'كل المحافظات' : gov}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="category-filters">
                    <Filter size={18} />

                    {categories.map((item) => (
                        <button
                            key={item}
                            className={category === item ? 'active' : ''}
                            onClick={() => setCategory(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>

            </section>

            <section className="reports-grid">

                {sortedReports.length > 0 ? (
                    sortedReports.map(report => (
                        <article className="report-card" key={report.id}>

                            <div className="report-image">
                                <img
                                    src={report.image}
                                    alt={report.title}
                                />

                                <span className={`status status-${report.status}`}>
                                    {report.status}
                                </span>
                            </div>

                            <div className="report-content">

                                <span className="report-category">
                                    {report.category}
                                </span>

                                <h3>{report.title}</h3>

                                <p>{report.description}</p>

                                <div className="report-meta">

                                    <span>
                                        <MapPin size={15} />
                                        {report.location}
                                    </span>

                                    <span>
                                        <Clock size={15} />
                                        {report.date}
                                    </span>

                                </div>

                                <Link
                                    to={`/reports/${report.id}`}
                                    className="report-details"
                                >
                                    عرض التفاصيل
                                    <ArrowUpLeft size={18} />
                                </Link>

                            </div>

                        </article>
                    ))
                ) : (
                    <div className="empty-reports">
                        <Search size={35} />
                        <h3>ما لقينا بلاغات!</h3>
                        <p>جربي كلمة بحث أو تصنيف مختلف.</p>
                    </div>
                )}

            </section>

        </main>
    );
}

export default Explore;
