
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    MapPin,
    Clock,
    CalendarDays,
    ArrowRight,
    ThumbsUp,
    ShieldCheck,
    AlertCircle
} from 'lucide-react';

import { getReports } from '../data/reports';

function ReportDetails() {
    const { id } = useParams();

    const [reports, setReports] = useState(getReports);
    const handleStatusChange = (newStatus) => {
        const updatedReports = reports.map((item) =>
            item.id === report.id
                ? { ...item, status: newStatus }
                : item
        );

        setReports(updatedReports);

        localStorage.setItem(
            'balagh-reports',
            JSON.stringify(updatedReports)
        );
    };

    const report = reports.find((item) => item.id === Number(id));

    // جلب بيانات التأييد المحفوظة
    const [voteData, setVoteData] = useState(() => {
        const savedVotes = JSON.parse(
            localStorage.getItem('balagh-votes') || '{}'
        );

        return savedVotes[id] || {
            count: 12,
            voted: false
        };
    });

    const [comments, setComments] = useState(() => {
        const savedComments = JSON.parse(
            localStorage.getItem('balagh-comments') || '{}'
        );

        return savedComments[id] || [];
    });

    const [newComment, setNewComment] = useState('');
    const [userName, setUserName] = useState(
        () => localStorage.getItem('balagh-user-name') || ''
    );
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [commentToDelete, setCommentToDelete] = useState(null);
    const [editingCommentId, setEditingCommentId] = useState(null);
    const [editedCommentText, setEditedCommentText] = useState('');

    if (!report) {
        return (
            <div className="not-found">
                <AlertCircle size={45} />
                <h2>البلاغ غير موجود</h2>
                <Link to="/explore">العودة إلى البلاغات</Link>
            </div>
        );
    }

    const handleVote = () => {
        const newVoteData = {
            count: voteData.voted
                ? voteData.count - 1
                : voteData.count + 1,

            voted: !voteData.voted
        };

        setVoteData(newVoteData);

        const savedVotes = JSON.parse(
            localStorage.getItem('balagh-votes') || '{}'
        );

        savedVotes[id] = newVoteData;

        localStorage.setItem(
            'balagh-votes',
            JSON.stringify(savedVotes)
        );
    };


    const handleAddComment = () => {
        if (!newComment.trim()) return;

        const newCommentData = {
            id: Date.now(),
            name: userName.trim() || 'مستخدم Balagh',
            text: newComment.trim(),
            date: new Date().toLocaleString('ar-SY', {
                dateStyle: 'medium',
                timeStyle: 'short'
            })
        };

        const savedComments = JSON.parse(
            localStorage.getItem('balagh-comments') || '{}'
        );

        const updatedComments = [
            ...(savedComments[id] || []),
            newCommentData
        ];

        savedComments[id] = updatedComments;

        localStorage.setItem(
            'balagh-comments',
            JSON.stringify(savedComments)
        );

        setComments(updatedComments);
        setNewComment('');
    };


    const handleEditComment = (comment) => {
        setEditingCommentId(comment.id);
        setEditedCommentText(comment.text);
    };

    const saveEditedComment = () => {
        if (!editedCommentText.trim()) return;

        const updatedComments = comments.map((comment) =>
            comment.id === editingCommentId
                ? { ...comment, text: editedCommentText.trim() }
                : comment
        );

        const savedComments = JSON.parse(
            localStorage.getItem('balagh-comments') || '{}'
        );

        savedComments[id] = updatedComments;

        localStorage.setItem(
            'balagh-comments',
            JSON.stringify(savedComments)
        );

        setComments(updatedComments);
        setEditingCommentId(null);
        setEditedCommentText('');
    };

    const cancelEditComment = () => {
        setEditingCommentId(null);
        setEditedCommentText('');
    };



    const handleDeleteComment = (commentId) => {
        setCommentToDelete(commentId);
        setShowDeleteModal(true);
    };

    const confirmDeleteComment = () => {
        const updatedComments = comments.filter(
            (comment) => comment.id !== commentToDelete
        );

        const savedComments = JSON.parse(
            localStorage.getItem('balagh-comments') || '{}'
        );

        savedComments[id] = updatedComments;

        localStorage.setItem(
            'balagh-comments',
            JSON.stringify(savedComments)
        );

        setComments(updatedComments);
        setShowDeleteModal(false);
        setCommentToDelete(null);
    };

    return (
        <main className="details-page">
            <div className="details-container">

                <Link to="/explore" className="back-link">
                    <ArrowRight size={18} />
                    العودة إلى البلاغات
                </Link>

                <div className="details-layout">

                    <section className="details-main">

                        <div className="details-image">
                            <img src={report.image} alt={report.title} />
                            <span className={`status status-${report.status}`}>
                                {report.status}
                            </span>
                        </div>

                        <div className="details-content">
                            <span className="report-category">
                                {report.category}
                            </span>

                            <h1>{report.title}</h1>

                            {/* تغيير حالة البلاغ */}
                            <div className="status-control">
                                <label htmlFor="report-status">
                                    تحديث حالة البلاغ
                                </label>

                                <select
                                    id="report-status"
                                    value={report.status}
                                    onChange={(e) => handleStatusChange(e.target.value)}
                                >
                                    <option value="جديد">جديد</option>
                                    <option value="قيد المعالجة">قيد المعالجة</option>
                                    <option value="تم الحل">تم الحل</option>
                                </select>
                            </div>

                            <p className="details-description">
                                {report.description}
                            </p>

                            <div className="details-info">
                                <div>
                                    <MapPin />
                                    <span>
                                        <small>الموقع</small>
                                        {report.location}
                                    </span>
                                </div>

                                <div>
                                    <Clock />
                                    <span>
                                        <small>تاريخ البلاغ</small>
                                        {report.date}
                                    </span>
                                </div>

                                <div>
                                    <CalendarDays />
                                    <span>
                                        <small>رقم البلاغ</small>
                                        #{report.id}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="comments-section">
                            <h3>التعليقات ({comments.length})</h3>

                            <div className="comment-form">
                                <input
                                    type="text"
                                    placeholder="اكتب اسمك..."
                                    value={userName}
                                    onChange={(e) => {
                                        setUserName(e.target.value);
                                        localStorage.setItem('balagh-user-name', e.target.value);
                                    }}
                                />
                                <textarea
                                    placeholder="اكتب تعليقك هنا..."
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                />

                                <button onClick={handleAddComment}>
                                    إضافة تعليق
                                </button>


                            </div>

                            <div className="comments-list">
                                {comments.length === 0 ? (
                                    <p>لا توجد تعليقات حتى الآن. كن أول من يعلّق!</p>
                                ) : (
                                    comments.map((comment) => (
                                        <div className="comment-card" key={comment.id}>
                                            <div className="comment-header">
                                                <div className="comment-user">
                                                    <div className="comment-avatar">
                                                        {comment.name?.charAt(0) || 'م'}
                                                    </div>

                                                    <strong>{comment.name || 'مستخدم Balagh'}</strong>
                                                </div>
                                                <small>{comment.date}</small>
                                            </div>


                                            {editingCommentId === comment.id ? (
                                                <div className="edit-comment-form">
                                                    <textarea
                                                        value={editedCommentText}
                                                        onChange={(e) => setEditedCommentText(e.target.value)}
                                                    />

                                                    <div className="edit-comment-actions">
                                                        <button
                                                            className="save-edit"
                                                            onClick={saveEditedComment}
                                                        >
                                                            حفظ التعديل
                                                        </button>

                                                        <button
                                                            className="cancel-edit"
                                                            onClick={cancelEditComment}
                                                        >
                                                            إلغاء
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <p>{comment.text}</p>
                                            )}



                                            <div className="comment-footer">
                                                {editingCommentId !== comment.id && (
                                                    <button
                                                        className="edit-comment"
                                                        onClick={() => handleEditComment(comment)}
                                                    >
                                                        تعديل
                                                    </button>
                                                )}

                                                <button
                                                    className="delete-comment"
                                                    onClick={() => handleDeleteComment(comment.id)}
                                                >
                                                    حذف التعليق
                                                </button>
                                            </div>

                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                    </section>

                    <aside className="details-sidebar">

                        <div className="vote-card">
                            <div className="vote-icon">
                                <ThumbsUp size={25} />
                            </div>

                            <h3>هل تواجه نفس المشكلة؟</h3>

                            <p>
                                أيّد هذا البلاغ حتى نساعد في لفت الانتباه
                                إلى المشكلة.
                            </p>

                            <div className="vote-count">
                                <strong>{voteData.count}</strong>
                                <span>شخصاً يؤيد هذا البلاغ</span>
                            </div>

                            <button
                                className={`vote-button ${voteData.voted ? 'voted' : ''}`}
                                onClick={handleVote}
                            >
                                <ThumbsUp size={18} />
                                {voteData.voted
                                    ? 'إلغاء التأييد'
                                    : 'أنا أواجه نفس المشكلة'}
                            </button>
                        </div>

                        <div className="trust-card">
                            <ShieldCheck size={25} />
                            <div>
                                <strong>صوتك يصنع فرقاً</strong>
                                <p>مشاركة السكان تساعد في تحسين أحيائنا.</p>
                            </div>
                        </div>

                    </aside>

                </div>
            </div>
            {showDeleteModal && (
                <div className="delete-modal-overlay">
                    <div className="delete-modal">
                        <div className="delete-modal-icon">
                            <AlertCircle size={30} />
                        </div>

                        <h3>حذف التعليق؟</h3>

                        <p>
                            هل أنت متأكد من حذف هذا التعليق؟
                            لا يمكن التراجع عن هذا الإجراء.
                        </p>

                        <div className="delete-modal-actions">
                            <button
                                className="cancel-delete"
                                onClick={() => {
                                    setShowDeleteModal(false);
                                    setCommentToDelete(null);
                                }}
                            >
                                إلغاء
                            </button>

                            <button
                                className="confirm-delete"
                                onClick={confirmDeleteComment}
                            >
                                حذف التعليق
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}

export default ReportDetails;
