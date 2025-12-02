import { create, type StateCreator } from 'zustand';
import { createJSONStorage, persist, devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

// interface
interface ITodo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

interface IActions {
  fetchTodos: () => Promise<void>;
  comleteTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

interface IinitialState {
  todos: ITodo[];
  isLoading: boolean;
}

interface ITodoState extends IinitialState, IActions {}

// initialState;

const initialState: IinitialState = {
  todos: [],
  isLoading: false,
};

// store
const todoStore: StateCreator<
  ITodoState,
  [
    ['zustand/immer', never],
    ['zustand/devtools', never],
    ['zustand/persist', unknown]
  ]
> = (set) => ({
  ...initialState,
  fetchTodos: async () => {
    set({ isLoading: true }, false, 'fetchTodos');

    try {
      const responce = await fetch('https://dummyjson.com/todos?limit=10');
      const data = await responce.json();
      set({ todos: data.todos }, false, 'fetchTodos/success');
    } catch (error) {
      console.log('Error fathching todos: ', error);
      set({ todos: [] }, false, 'fetchTodos/error');
    } finally {
      set({ isLoading: false }, false, 'fetchTodos/finally');
    }
  },
  comleteTodo: (id: number) => {
    set(
      // (state) => ({
      //   todos: state.todos.map((todo) =>
      //     todo.id === id ? { ...todo, completed: !todo.completed } : todo
      //   ),
      // }),
      (state) => {
        const todo = state.todos.find((todo: ITodo) => todo.id === id);
        if (todo) {
          todo.completed = !todo.completed;
        }
      },
      false,
      'completeTodo'
    );
  },
  deleteTodo: (id: number) => {
    // set((state) => ({
    //   todos: state.todos.filter((todo) => todo.id !== id),
    // }));
    set(
      (state) => {
        const index = state.todos.findIndex((todo: ITodo) => todo.id === id);
        if (index !== -1) {
          state.todos.splice(index, 1);
        }

        // const todos = get().todos;
        // return { todos: todos.filter((todo) => todo.id !== id) };
      },
      false,
      'deleteTodo'
    );
  },
});

const useTodoStore = create<ITodoState>()(
  immer(
    devtools(
      persist(todoStore, {
        name: 'todo-storage',
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ todos: state.todos }),
      })
    )
  )
);

//Selectors
export const useTodos = () => useTodoStore((state) => state.todos);
export const useIsLoading = () => useTodoStore((state) => state.isLoading);
export const fetchTodos = () => useTodoStore.getState().fetchTodos();
export const comleteTodo = (id: number) =>
  useTodoStore.getState().comleteTodo(id);
export const deleteTodo = (id: number) =>
  useTodoStore.getState().deleteTodo(id);
