import { createSlice } from '@reduxjs/toolkit'

interface IState {
  loginState: boolean
}

const initialState = {
  loginState: false,
}

const AuthStore = createSlice({
  name: 'cache',
  initialState,
  reducers: {
    changeLoginStateAction(state, { payload }) {
      state.loginState = payload
    },
  },
})

export default AuthStore.reducer
