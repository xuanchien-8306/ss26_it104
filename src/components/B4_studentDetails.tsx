import React from 'react'
import { useSearchParams } from 'react-router-dom'

function B4_studentDetails() {
    const [searchParams] = useSearchParams();

    const studentName = searchParams.get("studentName");

  return (
    <div>
        {studentName}
    </div>
  )
}

export default B4_studentDetails