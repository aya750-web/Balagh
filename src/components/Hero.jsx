
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    MapPin,
    CheckCircle2,
    Construction,
    Lightbulb
} from 'lucide-react';

function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-glow"></div>

            <div className="container hero-grid">

                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="hero-badge">
                        <span className="live-dot"></span>
                        صوت المجتمع يصنع الفرق
                    </div>

                    <h1>
                        مدينتك تستحق
                        <br />
                        <span>أن تكون أفضل.</span>
                    </h1>

                    <p className="hero-description">
                        شفت مشكلة بمنطقتك؟ لا تكتفي بالمشاهدة.
                        بلّغ عنها، شارك صوتك، وتابع كيف ممكن
                        نغيّر واقع مدينتنا للأفضل.
                    </p>

                    <div className="hero-buttons">
                        <a href="#report" className="primary-btn">
                            أبلغ عن مشكلة
                            <ArrowLeft size={18} />
                        </a>

                        <a href="#reports" className="outline-btn">
                            استكشف البلاغات
                        </a>
                    </div>

                    <div className="hero-trust">
                        <div className="trust-avatars">
                            <span>أ</span>
                            <span>م</span>
                            <span>س</span>
                            <span>+</span>
                        </div>
                        <div>
                            <strong>مجتمع يصنع التغيير</strong>
                            <small>كل بلاغ هو خطوة نحو الأفضل</small>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="visual-circle"></div>

                    <div className="floating-tag tag-top">
                        <CheckCircle2 size={18} color="#38b89a" />
                        <span>تم حل المشكلة!</span>
                    </div>

                    <div className="city-card">
                        <div className="city-card-top">
                            <span>بلاغات من مجتمعك</span>
                            <span className="live-label">LIVE</span>
                        </div>

                        <div className="map-visual">
                            <div className="map-road road-one"></div>
                            <div className="map-road road-two"></div>
                            <div className="map-road road-three"></div>

                            <div className="map-block block-one"></div>
                            <div className="map-block block-two"></div>
                            <div className="map-block block-three"></div>
                            <div className="map-block block-four"></div>

                            <div className="map-pin pin-one">
                                <Construction size={16} />
                            </div>
                            <div className="map-pin pin-two">
                                <Lightbulb size={16} />
                            </div>

                            <div className="map-location">
                                <MapPin size={14} />
                                منطقتك
                            </div>
                        </div>

                        <div className="city-card-bottom">
                            <div>
                                <strong>12</strong>
                                <small>بلاغاً جديداً</small>
                            </div>
                            <div>
                                <strong>08</strong>
                                <small>قيد المعالجة</small>
                            </div>
                            <div>
                                <strong>24</strong>
                                <small>تم حلها</small>
                            </div>
                        </div>
                    </div>

                    <div className="floating-tag tag-bottom">
                        <span className="live-dot"></span>
                        صوتك مسموع
                    </div>
                </motion.div>

            </div>
        </section>
    );
}

export default Hero;
