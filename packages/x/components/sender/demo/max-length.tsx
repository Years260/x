import { Sender } from '@ant-design/x';
import { Flex } from 'antd';
import React, { useState } from 'react';

const Demo: React.FC = () => {
  const [value, setValue] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = (message: string) => {
    setValue('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      console.log('发送消息:', message);
    }, 1000);
  };

  return (
    <Flex vertical gap="middle">
      <div>
        <h4>标准模式 - 最大长度20字符</h4>
        <Sender
          value={value}
          onChange={setValue}
          onSubmit={handleSubmit}
          loading={loading}
          maxLength={20}
          placeholder="请输入消息，最多20个字符..."
          autoSize={{ minRows: 3, maxRows: 5 }}
        />
      </div>
      
      <div>
        <h4>词槽模式 - 每个输入框最大长度10字符</h4>
        <Sender
          onSubmit={handleSubmit}
          loading={loading}
          maxLength={10}
          slotConfig={[
            {
              type: 'text',
              value: '你好，我是',
            },
            {
              type: 'input',
              key: 'name',
              props: {
                placeholder: '请输入姓名',
                defaultValue: '',
              },
            },
            {
              type: 'text',
              value: '，来自',
            },
            {
              type: 'input',
              key: 'city',
              props: {
                placeholder: '请输入城市',
                defaultValue: '',
              },
            },
          ]}
        />
      </div>
    </Flex>
  );
};

export default Demo;