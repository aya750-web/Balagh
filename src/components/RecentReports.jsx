
import { motion } from 'framer-motion';
import {
    MapPin,
    MessageCircle,
    ThumbsUp,
    ArrowLeft,
    Lightbulb,
    Trash2,
    Construction,
} from 'lucide-react';

const reports = [
    {
        id: 1,
        title: 'إنارة الشارع معطلة',
        description: 'الشارع مظلم منذ عدة أيام ونحتاج إلى صيانة أعمدة الإنارة.',
        category: 'إنارة',
        location: 'شارع الجامعة',
        status: 'قيد المعالجة',
        type: 'warning',
        votes: 24,
        comments: 8,
        icon: Lightbulb,
        color: '#e6b75c',
    },
    {
        id: 2,
        title: 'تراكم النفايات',
        description: 'تراكم النفايات في الحاويات وعدم تفريغها بشكل منتظم.',
        category: 'نظافة',
        location: 'حي الورد',
        status: 'بلاغ جديد',
        type: 'new',
        votes: 18,
        comments: 5,
        icon: Trash2,
        color: '#38b89a',
    },
    {
        id: 3,
        title: 'حفرة في الطريق',
        description: 'وجود حفرة كبيرة تسبب إزعاجاً وخطراً على السيارات.',
        category: 'طرق',
        location: 'شارع المدارس',
        status: 'تم الحل',
        type: 'resolved',
        votes: 42,
        comments: 12,
        icon: Construction,
        color: '#ff684d',
    },
];

function RecentReports() {
    return (
        <section className="reports-section section-padding" id="reports">
            <div className="container">

                <div className="section-heading">
                    <div>
                        <span className="section-label">من مجتمعنا</span>
                        <h2>آخر البلاغات <span>المجتمعية.</span></h2>
                        <p>تابع المشاكل التي يشاركها الناس في مناطقهم.</p>
                    </div>

                    <a href="#reports" className="view-all">
                        عرض جميع البلاغات <ArrowLeft size={17} />
                    </a>
                </div>

                <div className="reports-grid">
                    {reports.map((report, index) => {
                        const Icon = report.icon;

                        return (
                            <motion.article
                                className="report-card"
                                key={report.id}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.12 }}
                                whileHover={{ y: -7 }}
                            >
                                <div className="report-top">
                                    <div
                                        className="report-icon"
                                        style={{
                                            color: report.color,
                                            background: `${report.color}15`,
                                        }}
                                    >
                                        <Icon size={23} />
                                    </div>

                                    <span className={`status status-${report.type}`}>
                                        {report.status}
                                    </span>
                                </div>

                                <span className="report-category">{report.category}</span>

                                <h3>{report.title}</h3>
                                <p className="report-description">
                                    {report.description}
                                </p>

                                <div className="report-location">
                                    <MapPin size={15} />
                                    {report.location}
                                </div>

                                <div className="report-footer">
                                    <span>
                                        <ThumbsUp size={15} /> {report.votes}
                                    </span>
                                    <span>
                                        <MessageCircle size={15} /> {report.comments}
                                    </span>
                                    <button aria-label="عرض تفاصيل البلاغ">
                                        <ArrowLeft size={17} />
                                    </button>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}

export default RecentReports;
