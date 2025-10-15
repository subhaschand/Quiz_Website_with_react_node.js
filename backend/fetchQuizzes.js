// fetchQuizzes.js - simple Node fetch to list quizzes
const fetch = global.fetch || require('node-fetch');
(async ()=>{
  try{
    const res = await fetch('http://localhost:5000/api/quizzes')
    const data = await res.json()
    console.log('Quizzes count:', data.length)
    data.slice(0,5).forEach((q,i)=> console.log(i+1, q.title, q._id))
  }catch(e){
    console.error('Fetch failed:', e.message || e)
  }
})();
