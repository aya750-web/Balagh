
import { motion } from 'framer-motion';
import { FileText, CheckCircle2, Clock, Users } from 'lucide-react';

const stats = [
    {
        title: 'إجمالي البلاغات',
        value: '1,284',
        icon: FileText,
        color: '#ff684d',
    },
    {
        title: 'بلاغات تم حلها',
        value: '856',
        icon: CheckCircle2,
        color: '#38b89a',
    },
    {
        title: 'قيد المعالجة',
        value: '312',
        icon: Clock,
        color: '#e6b75c',
    },
    {
        title: 'مواطن مشارك',
        value: '2,450',
        icon: Users,
        color: '#8c9eff',
    },
];

function Stats() {
    return (
        <section className="stats-section">
            <div className="container stats-grid">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;

                    return (
                        <motion.div
                            className="stat-card"
                            key={stat.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div
                                className="stat-icon"
                                style={{ color: stat.color, background: `${stat.color}15` }}
                            >
                                <Icon size={22} />
                            </div>

                            <div>
                                <h3>{stat.value}</h3>
                                <p>{stat.title}</p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}

export default Stats;
