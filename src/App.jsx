import React, { useState, useRef } from "react";

function App() {
  const [todo, setTodo] = useState(""); // 입력한 할 일
  const [list, setList] = useState([]); // 할 일 목록
  const [editId, setEditId] = useState(null); // 지금 수정 중인 item id
  const [editText, setEditText] = useState(""); // 수정 입력값

  const idRef = useRef(1);
  const inputRef = useRef(null);

  const [isComposing, setIsComposing] = useState(false); // 한글 입력 중 여부

  // 할 일 추가
  const addTodo = () => {
    console.log("addTodo");
    if (todo.trim() === "") {
      alert("메세지를 입력하세요.");

      inputRef.current.focus();
      return;
    }

    // setList([...list, todo]);
    setList((prev) => [
      ...prev, //  setList(["1", "2", "3"])
      { id: idRef.current++, text: todo },
    ]);

    setTodo(""); // 입력창 비우기
  };

  // 할 일 삭제
  const deleteTodo = (id) => {
    console.log("deleteTodo");
    setList((prev) => prev.filter((item) => item.id !== id));
  };

  // const deleteTodo = (index) => {
  //   const newList = list.filter((_, i)=> i!==index);
  //   setList(newList);
  // }

  // 수정 진입
  const startEdit = (id, text) => {
    console.log("수정 진입");
    setEditId(id);
    setEditText(text);
  };

  // 수정 저장
  const saveEdit = () => {
    if (editText.trim() === "") return;
    setList((prev) =>
      prev.map((item) =>
        item.id === editId ? { ...item, text: editText } : item
      )
    );
    setEditId(null);
    setEditText("");
  };

  // 수정 취소
  const cancelEdit = () => {
    setEditId(null);
    setEditText("");
  };

  // 엔터키 눌렀을때도 todo 추가
  const handleKeyDown = (e) => {
    // e : 사용자 행동 감지 이벤트 객체
    if (isComposing) return; // 한글 조합 중이면 무시
    if (e.code === "Enter") {
      e.preventDefault();
      addTodo();
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>to-do list</h1>

      {/* 입력창 + 버튼 */}
      <input
        ref={inputRef}
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        onKeyDown={handleKeyDown}
        onCompositionStart={() => setIsComposing(true)}
        onCompositionEnd={() => setIsComposing(false)}
        // onDoubleClick={(e) => {
        //   console.log(e);
        // }}
        placeholder="할 일을 입력하세요"
      />
      <button type="button" onClick={addTodo}>
        추가
      </button>

      {/* 할 일 목록 */}

      {list.map((item, index) => (
        <div key={item.id}>
          {editId === item.id ? (
            <>
              {index + 1}.
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <button onClick={saveEdit}>저장</button>
              <button onClick={cancelEdit}>취소</button>
            </>
          ) : (
            <>
              {index + 1}. {item.text}
              <button onClick={() => startEdit(item.id, item.text)}>
                수정
              </button>
              <button onClick={() => deleteTodo(item.id)}>삭제</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;
