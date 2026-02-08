export default function Admin() {
  return (
    <>
      <div className="fixed top-8 left-8 bg-white rounded-lg p-2 w-[80px] h-[60px] flex flex-col justify-center items-center shadow">
        <button>戻る</button>
      </div>
      <div className="flex flex-col justify-center items-center gap-10 translate-y-70">
        <h2 className="text-[40px] text-center text-shadow">
          名前を変更する場合は入力してください。
        </h2>
        <div className="flex gap-4">
          <input
            className="w-[400px] h-[60px] border-2 border-blue-400 rounded-lg bg-[#EEE0CC] p-2"
            type="text"
            placeholder="名前"
          />
          <button
            className="w-[120px] h-[60px] bg-green-300 rounded-lg flex flex-col justify-center items-center"
            type="submit"
          >
            送信
          </button>
        </div>
      </div>
    </>
  );
}
