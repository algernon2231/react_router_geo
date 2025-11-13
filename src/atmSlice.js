import { createSlice } from "@reduxjs/toolkit"


const formatDateTime = () => {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();

  // 12-hour conversion + AM/PM
  let hours = now.getHours();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours === 0 ? 12 : hours; // convert 0 -> 12
  const hh = String(hours).padStart(2, '0');

  const min = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');

  return `${dd}/${mm}/${yyyy} ${hh}:${min}:${ss} ${ampm}`;
};


export const atmSlice = createSlice({
    name : 'atm',
    initialState: {
        balance:200,
        withdraw: 0,
       history: [],
       message:''
    },
    
    reducers: {     
            withdraw50: state => { 
                 if(state.balance < 50) {
                     state.message  = 'Ko du tien de giao dich';
                     return ;
                 }
                  state.balance -= 50 ; 
                  state.withdraw += 50; 
                  state.lastWithDrawTime = formatDateTime()
                  state.history.push({
                        amount: 50,
                        balanceAfter:state.balance,
                        time: formatDateTime()
                  })
                  state.message = ''
                },
            withdraw100: state => { 
                 if(state.balance <100) {
                     state.message = 'Ko du tien giao dich';
                     return ;
                 }
                 state.balance -= 100; 
                 state.withdraw += 100; 
                 state.lastWithDrawTime = formatDateTime()
                 state.history.push({
                        amount:100,
                        balanceAfter: state.balance,
                        time: formatDateTime()
                 });
                 state.message = ''

                },
                withdraw: (state,action) => {
                    if(state.balance < action.payload ) {
                         state.message = 'Ko du tien giao dich. Vui long kiem tra lai so du';
                         return;
                    } 
                    state.message = 'Giao dich thanh cong'
                    state.balance -= Number(action.payload);
                    state.withdraw += Number(action.payload);
                    state.lastWithDrawTime = formatDateTime();
                    state.history.push({
                        amount: action.payload,
                        balanceAfter: state.balance,
                        time: formatDateTime()
                    })
                }
    }
})

export const { withdraw100, withdraw50, withdraw } = atmSlice.actions ;
export default atmSlice.reducer ;