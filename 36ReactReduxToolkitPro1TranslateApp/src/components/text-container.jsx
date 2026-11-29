import { useDispatch, useSelector } from 'react-redux'
import { setText } from '../redux/slices/translate-slice'
import { ArrowRight, Volume2 } from 'lucide-react'
import Loader from './loader'

const TextContainer = () => {

    const {isLoading, sourceLang, targetLang, textToTranslate, translatedText} = useSelector(
        (store) => store.translateReducer
    )

    const dispatch = useDispatch()

    const handleClear = () => {
        dispatch(setText(""))
    }

    const handleCopy = () => {
        window.navigator.clipboard.writeText(translatedText)
    }

    const handleSpeakSource = () => {
        window.speechSynthesis.cancel()

        const utterance = new SpeechSynthesisUtterance(textToTranslate)

        if (sourceLang.value){
            utterance.lang = sourceLang.value
        }

        window.speechSynthesis.speak(utterance)
    }

    const handleSpeakTarget = () => {
        window.speechSynthesis.cancel()

        const utterance = new SpeechSynthesisUtterance(translatedText)

        if (targetLang.value) {
            utterance.lang = targetLang.value
        }

        window.speechSynthesis.speak(utterance)
    }

  return (
    <div className="flex gap-4 mt-6 lg:gap-8 flex-col lg:flex-row">
        <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
                <label htmlFor="" className="text-sm text-zinc-300">Input to be translated</label>

                <div className="flex items-center gap-3">
                    <button className="btn" onClick={handleSpeakSource}>
                        <Volume2 className='size-4' />
                        Read aloud
                    </button>
                    <button className="btn" onClick={handleClear}>
                        Clear
                    </button>
                </div>
            </div>

            <div>
                <textarea name="" id=""
                maxLength={500}
                value={textToTranslate}
                onChange={(e)=>dispatch(setText(e.target.value))}
                placeholder='What u want to translate'
                />
            </div>
        </div>

        <div className="flex items-center justify-center lg:flex-col">
            <div className="size-8 lg:size-12 bg-blue-600 rounded-full grid place-items-center">
                <ArrowRight className='size-4 lg:size-6 max-lg:rotate-90'/>
            </div>
        </div>

        <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
                <label htmlFor="" className="text-sm text-zinc-300">Result</label>

                <div className="flex items-center gap-3">
                    <button className="btn" onClick={handleSpeakTarget}>
                        <Volume2 className='size-4' />
                        Read Aloud
                    </button>

                    <button className="btn" onClick={handleCopy}>
                        Copy
                    </button>
                </div>
            </div>

            <div className="relative">
                <textarea name="" id="" className="text-gray-300" disabled value={translatedText}></textarea>

                {isLoading && <Loader />}

                {!isLoading && !translatedText && !textToTranslate.trim() && (
                    <div className="absolute inset-0 grid place-items-center">
                        <div className="text-zinc-500 text-sm">Translation is waiting</div>
                    </div>
                )}
            </div>
        </div>
    </div>
  )
}

export default TextContainer