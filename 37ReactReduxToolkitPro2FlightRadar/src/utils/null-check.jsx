import { CircleQuestionMark } from 'lucide-react'
import React from 'react'

const nullCheck = (value) => {
  return value || <CircleQuestionMark title="unknown" className='size-5' />
}

export default nullCheck