
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, MapPin, Send, ImagePlus } from 'lucide-react';
import { getReports, saveReports } from '../data/reports';

function CreateReport() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        category: '',
        governorate: '',
        location: '',
        description: ''
    });

    const [image, setImage] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleImage = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!file.type.startsWith('image/')) {
            setError('الرجاء اختيار ملف صورة صالح.');
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError('حجم الصورة يجب ألا يتجاوز 2MB.');
            return;
        }

        setError('');

        const reader = new FileReader();

        reader.onloadend = () => {
            setImage(reader.result);
        };

        reader.readAsDataURL(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.category) {
            setError('الرجاء اختيار تصنيف البلاغ.');
            return;
        }

        const newReport = {
            id: Date.now(),
            ...formData,
            status: 'جديد',
            date: 'الآن',
            image: image || 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000'
        };

        const updatedReports = [newReport, ...getReports()];

        try {
            saveReports(updatedReports);
            navigate('/explore');
        } catch {
            setError('تعذر حفظ البلاغ. قد تكون مساحة التخزين ممتلئة.');
        }
    };

    return (
        <main className="create-page">
            <div className="create-container">

                <div className="create-heading">
                    <span>MAKE A DIFFERENCE</span>
                    <h1>صوتك يبدأ من <span>بلاغ.</span></h1>
                    <p>
                        ساهم في تحسين مدينتك من خلال الإبلاغ عن المشاكل
                        التي تواجهك في منطقتك.
                    </p>
                </div>

                <form className="create-form" onSubmit={handleSubmit}>

                    <div className="form-section-title">
                        <span>01</span>
                        <div>
                            <h3>معلومات البلاغ</h3>
                            <p>أخبرنا عن المشكلة التي تريد الإبلاغ عنها.</p>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>المحافظة</label>

                        <select
                            name="governorate"
                            value={formData.governorate}
                            onChange={handleChange}
                            required
                        >
                            <option value="">اختر المحافظة</option>
                            <option value="دمشق">دمشق</option>
                            <option value="ريف دمشق">ريف دمشق</option>
                            <option value="حلب">حلب</option>
                            <option value="حمص">حمص</option>
                            <option value="حماة">حماة</option>
                            <option value="اللاذقية">اللاذقية</option>
                            <option value="طرطوس">طرطوس</option>
                            <option value="إدلب">إدلب</option>
                            <option value="درعا">درعا</option>
                            <option value="السويداء">السويداء</option>
                            <option value="دير الزور">دير الزور</option>
                            <option value="الرقة">الرقة</option>
                            <option value="الحسكة">الحسكة</option>
                            <option value="القنيطرة">القنيطرة</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>عنوان البلاغ</label>
                        <input
                            type="text"
                            name="title"
                            placeholder="مثلاً: حفرة كبيرة في الطريق"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            minLength={5}
                        />
                    </div>

                    <div className="form-group">
                        <label>تصنيف المشكلة</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">اختر التصنيف</option>
                            <option value="الطرق">الطرق</option>
                            <option value="الإنارة">الإنارة</option>
                            <option value="النظافة">النظافة</option>
                            <option value="المياه">المياه</option>
                            <option value="المرور">المرور</option>
                            <option value="أخرى">أخرى</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>
                            <MapPin size={16} /> موقع المشكلة
                        </label>
                        <input
                            type="text"
                            name="location"
                            placeholder="المنطقة - المدينة"
                            value={formData.location}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>وصف المشكلة</label>
                        <textarea
                            name="description"
                            placeholder="اشرح لنا تفاصيل المشكلة..."
                            value={formData.description}
                            onChange={handleChange}
                            required
                            minLength={10}
                            rows="5"
                        />
                    </div>

                    <div className="form-section-title second-title">
                        <span>02</span>
                        <div>
                            <h3>صورة المشكلة</h3>
                            <p>أضف صورة تساعد على فهم المشكلة بشكل أفضل.</p>
                        </div>
                    </div>

                    <label className="upload-area">
                        {image ? (
                            <img src={image} alt="معاينة الصورة" />
                        ) : (
                            <>
                                <ImagePlus size={35} />
                                <strong>اضغط لإضافة صورة</strong>
                                <small>PNG أو JPG - الحد الأقصى 2MB</small>
                            </>
                        )}

                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImage}
                            hidden
                        />
                    </label>

                    {error && <p className="form-error">{error}</p>}

                    <button type="submit" className="submit-report">
                        إرسال البلاغ
                        <Send size={18} />
                    </button>

                </form>
            </div>
        </main>
    );
}

export default CreateReport;
