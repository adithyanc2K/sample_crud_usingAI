exports.getLogin = (req, res) => {
  res.render('login', { error: null });
};

exports.postLogin = (req, res) => {
  const { email, password } = req.body;
  if (email === 'admin@example.com' && password === 'admin123') {
    req.session.user = { role: 'admin', email };
    return res.redirect('/admin/home');
  }
  if (email === 'user@example.com' && password === 'user123') {
    req.session.user = { role: 'user', email };
    return res.redirect('/user/home');
  }
  res.render('login', { error: 'Invalid credentials' });
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
};

exports.home = (req, res) => {
  if (!req.session.user) return res.redirect('/login');
  if (req.session.user.role === 'admin') return res.redirect('/admin/dashboard');
  if (req.session.user.role === 'user') return res.redirect('/user/dashboard');
  res.redirect('/login');
};
