// Simple smoke test for the Quiz App backend
// Requires Node 18+ (global fetch available)

async function run(){
  const base = 'http://localhost:5000/api'
  const rand = Math.floor(Math.random()*100000)
  const email = `smoketest+${rand}@example.com`
  const password = 'Password123!'
  const username = `smoke${rand}`

  try{
    console.log('Registering user...')
    let res = await fetch(`${base}/auth/register`, {
      method: 'POST', headers: {'content-type':'application/json'},
      body: JSON.stringify({ username, email, password })
    })
    const reg = await res.json()
    if (!res.ok) throw new Error('Register failed: ' + JSON.stringify(reg))
    console.log('Registered:', reg.user.username)

    console.log('Logging in...')
    res = await fetch(`${base}/auth/login`, {
      method: 'POST', headers: {'content-type':'application/json'},
      body: JSON.stringify({ email, password })
    })
    const login = await res.json()
    if (!res.ok) throw new Error('Login failed: ' + JSON.stringify(login))
    const token = login.token
    console.log('Logged in, token length:', token?.length)

    console.log('Creating quiz...')
    const quizPayload = {
      title: `Smoke Quiz ${rand}`,
      description: 'A quiz created by automated smoke test',
      public: true,
      questions: [
        { text: 'What is 2+2?', options: ['3','4','5','6'], correctIndex: 1 },
        { text: 'What is the color of the sky?', options: ['Green','Blue','Red','Yellow'], correctIndex: 1 }
      ]
    }

    res = await fetch(`${base}/quizzes`, {
      method: 'POST', headers: { 'content-type':'application/json', 'authorization': `Bearer ${token}` },
      body: JSON.stringify(quizPayload)
    })
    const created = await res.json()
    if (!res.ok) throw new Error('Create quiz failed: ' + JSON.stringify(created))
    console.log('Created quiz id:', created._id)

    console.log('Listing public quizzes...')
    res = await fetch(`${base}/quizzes`)
    const list = await res.json()
    if (!res.ok) throw new Error('List quizzes failed: ' + JSON.stringify(list))
    console.log('Total public quizzes:', list.length)

    const found = list.find(q => q._id === created._id) || list[0]
    if (!found) throw new Error('No quiz found to fetch')
    const fetchId = found._id

    console.log('Fetching quiz by id:', fetchId)
    res = await fetch(`${base}/quizzes/${fetchId}`)
    const quiz = await res.json()
    if (!res.ok) throw new Error('Fetch quiz failed: ' + JSON.stringify(quiz))
    console.log('Fetched quiz title:', quiz.title)

    console.log('Simulating taking quiz...')
    // Simulate choosing option 1 (index 0) for each question
    let score = 0
    quiz.questions.forEach((q, i) => {
      const chosen = 0
      if (chosen === q.correctIndex) score++
    })
    console.log(`Simulated score: ${score}/${quiz.questions.length}`)

    console.log('Smoke test completed successfully.')
  }catch(err){
    console.error('Smoke test failed:', err.message || err)
    process.exitCode = 2
  }
}

run()
