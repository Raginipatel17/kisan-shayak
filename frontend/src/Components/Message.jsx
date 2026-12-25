export default function Message({message}) {
  return (
    <div className="w-fit max-w-[80%] ml-auto bg-[#E2F0D9] border border-[#C9DFC0] px-4 py-3 rounded-2xl rounded-br-sm shadow-sm mb-1">
        <div className="flex flex-col text-[#29452D] text-sm sm:text-base break-words">
            {message}
        </div>
</div>
  )
}
