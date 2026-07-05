const Notice = require('../models/Notice');
const User = require('../models/User');

exports.createNotice = async (req, res) => {
    try {
        const { title, content } = req.body;
        const user = await User.findById(req.user.userId);
        
        if (!user || (user.role !== 'admin' && user.role !== 'class_teacher')) {
            return res.status(403).json({ message: 'Not authorized to post notices' });
        }

        const classAssigned = user.role === 'admin' ? 'All' : user.classAssigned;

        const notice = new Notice({
            title,
            content,
            authorRole: user.role,
            classAssigned
        });

        await notice.save();
        res.status(201).json({ message: 'Notice posted successfully', notice });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getNotices = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId);
        
        let query = {};
        if (user.role === 'student' || user.role === 'class_teacher') {
            // Can see global notices and their own class notices
            query = { $or: [{ classAssigned: 'All' }, { classAssigned: user.classAssigned }] };
        } else if (user.role === 'admin') {
            // Admin sees all
            query = {};
        } else {
            // Subject teachers see global
            query = { classAssigned: 'All' };
        }

        const notices = await Notice.find(query).sort({ datePosted: -1 });
        res.status(200).json(notices);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
