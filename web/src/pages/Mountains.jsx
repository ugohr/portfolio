import { useEffect } from 'react'

function Mountains() {
  useEffect(() => {
    document.title = 'Montagnes'
  }, [])

  return (
    <div className="app">
      <div id="content">

      <div className="lines">

      </div>
      </div>
    </div>
  )
}

export default Mountains
