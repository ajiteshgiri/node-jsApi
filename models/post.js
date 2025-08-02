const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  id: Number,
  title: String,
  titleUrl: String,
  content: String,
  description: String,
  keywords: String,
  posttime: Number,
  status: String,
  heading: String,
  categoryName: String,
  siteId: Number,
  pageType: String,
  imgUrl: String,
  extraTag: String,
  tfnHeader: String,
  tfnFooter1: String,
  tfnFooter2: String,
  tfnFooter3: String,
  tfnPopup: String,
  countryCode: String,
  contImag1: String,
  contImag2: String,
  contImag3: String,
  countryNum1: String,
  countryNum2: String,
  countryNum3: String,
  author_name: String,
  lang_code: String,
  old_url: String
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);
