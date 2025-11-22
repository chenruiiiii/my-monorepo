import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface IInitialState {
  name: string;
  message: string;
}

const initialState: IInitialState = {
  name: "counter",
  message: "hello world",
}


const counterStore = createSlice({
  name: "counter",
  initialState,
  reducers: {
    changeMessageAction(state, { payload }: PayloadAction<string>) {
      // PayloadAction是React提供的明确定义payload数据类型  这里的泛型指明了payload的数据类型
      state.message = payload
    }
  },
})

export default counterStore.reducer
