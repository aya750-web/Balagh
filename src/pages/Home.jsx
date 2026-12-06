
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import RecentReports from '../components/RecentReports';

function Home() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Stats />
                <RecentReports />
                <section className="how-it-works" id="how-it-works">
                    <div className="container">
                        <div className="section-heading">
                            <span>خطوات بسيطة</span>
                            <h2>كيف نعمل؟</h2>
                            <p>
                                شارك في تحسين مدينتك من خلال ثلاث خطوات بسيطة.
                            </p>
                        </div>

                        <div className="steps-grid">
                            <div className="step-card">
                                <h3>01</h3>
                                <h4>اكتشف المشكلة</h4>
                                <p>لاحظ مشكلة في منطقتك تستحق الاهتمام؟ لا تتردد في الإبلاغ عنها.</p>
                            </div>

                            <div className="step-card">
                                <h3>02</h3>
                                <h4>قدّم بلاغك</h4>
                                <p>أضف تفاصيل المشكلة وموقعها حتى يتمكن الجميع من فهمها.</p>
                            </div>

                            <div className="step-card">
                                <h3>03</h3>
                                <h4>تابع التقدّم</h4>
                                <p>تابع حالة البلاغ وشاهد كيف تتحول مشاركتك إلى تغيير حقيقي.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}

export default Home;
