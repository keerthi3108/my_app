/* GET homepage*/
const index=(req,res)=>{
    res.render('index',{title : ' bujji'});
};
module.exports={
    index
};