import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

function B3_StudentDetail() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get("StudentName") || "");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setKeyword(e.target.value);
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSearchParams({StudentName: keyword});
  }
  
  return (
    <form onSubmit={handleSubmit}>
        <input value={keyword} onChange={handleChange} type="text" placeholder='Nhập từ khoá tìm kiếm'/>
        <button type='submit'>TÌm kiếm</button>
    </form>
  )
}

export default B3_StudentDetail   