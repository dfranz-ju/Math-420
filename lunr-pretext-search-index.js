var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "Math-420",
  "level": "1",
  "url": "#Math-420",
  "type": "Article",
  "number": "",
  "title": "Math 420 Exam Sage cells",
  "body": " Math 420 Exam Sage cells  This first cell contains all the relevant commands you need (you may need to scroll down to see everything in the cell). Execute the cell before you begin, and do your work in the other cells. If you encounter errors, let me know.            "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
