
const isProd = process.env.NODE_ENV === "production";


const renderLoginPage = (req,res)=>{

    // res.cookie('callbackUrl', req.query.callbackUrl, { httpOnly: true });
    // res.cookie('client_id', req.query.client_id, { httpOnly: true });

    res.cookie('callbackUrl', req.query.callbackUrl, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax"
    });

    res.cookie('client_id', req.query.client_id, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax"
    });

    res.render('login');
}

module.exports = renderLoginPage;




