import { PureComponent } from 'react';

interface IProps {
  name: string;
  age?: number;
}

interface IState {
  name: string;
}

// 使用IProps和IState定义类组件的属性和状态 ts类型推断和代码提示更完整

export class test_class_component extends PureComponent<IProps,IState> {
  constructor(props: IProps) {
    super(props);

    this.state = {
      name: 'test_class_component'
    }
  }

  render() {
    return (
      <div>{ this.state.name}</div>
    )
  }
}

export default test_class_component