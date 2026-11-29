import React, { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setSourceLang, setTargetLang, swap } from '../redux/slices/translate-slice'
import ReactSelect from "react-select";
import { selectStyles } from '../utils/constants';
import { ArrowLeftRight } from 'lucide-react';

const LanguageSelector = () => {

    const { isLoading, error, languages } = useSelector((store) => store.languageReducer)
    const { sourceLang, targetLang } = useSelector((store) => store.translateReducer)
    const dispatch = useDispatch()

    const formatted = useMemo(() => languages.map((item) => ({
        value: item.language, label: item.name
    })), [languages])

    const detect = { label: "Detect language", value: undefined }

    const handleSwap = () => {
        dispatch(swap())
    }

    return (
        <div className='space-y-4'>
            <div className="flex items-center gap-3 flex-col lg:flex-row">
                <div className="flex-1 w-full">
                    <label htmlFor="" className="text-sm text-zinc-300 block mb-2">Source language</label>
                    <ReactSelect
                        isDisabled={isLoading}
                        isLoading={isLoading}
                        options={[detect, ...formatted]}
                        value={sourceLang}
                        styles={selectStyles}
                        onChange={(lang) => {
                            if (lang.value === targetLang.value) {
                                return handleSwap()
                            }
                            dispatch(setSourceLang(lang))
                        }}
                        className='text-black'
                    />
                </div>

                <div className="flex justify-center items-center">
                    <button
                        disabled={!sourceLang.value}
                        onClick={handleSwap}
                        className="size-10 lg:size-12 bg-zink-700 rounded-full flex justify-center items-center disabled:opacity-50">
                        <ArrowLeftRight className='size-6' />
                    </button>
                </div>

                <div className="flex-1 w-full">
                    <label htmlFor="" className="text-sm text-zinc-300 block mb-2">Target Language</label>
                    <ReactSelect
                        isDisabled={isLoading}
                        isLoading={isLoading}
                        options={[...formatted]}
                        value={targetLang}
                        styles={selectStyles}
                        onChange={(lang) => {
                            if (lang.value === targetLang.value) {
                                return handleSwap()
                            }
                            dispatch(setTargetLang(lang))
                        }}
                        className='text-black'
                    />
                </div>
            </div>

            <div className="text-center">
                <p className="text-xs text-zinc-500">{languages.length} languages supported</p>
            </div>
        </div>
    )
}

export default LanguageSelector