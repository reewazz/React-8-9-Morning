import { Burger, Button, Group, Menu, Modal, PasswordInput, Switch, Tabs, Text, TextInput } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks';
import React, { useState } from 'react'
import { Carousel } from '@mantine/carousel';


const MantineUi = () => {
    const [loading,setLoading] = useState(false)
      const [opened, { toggle }] = useDisclosure();
        const [modalopened, { open, close }] = useDisclosure(false);

        const [name,setName] = useState("")


  return (
    <div className='h-screen px-20'> MantineUi

     <Carousel withIndicators height={500}>
      <Carousel.Slide>
         <div className="h-100" style={{backgroundImage:"url(https://images.pexels.com/photos/3131634/pexels-photo-3131634.jpeg)"}}  >f</div>
      </Carousel.Slide>

      <Carousel.Slide>
         <div className="h-100" style={{backgroundImage:"url(https://images.pexels.com/photos/3131634/pexels-photo-3131634.jpeg)"}}  >f</div>

      </Carousel.Slide>
      <Carousel.Slide>
         <div className="h-100" style={{backgroundImage:"url(https://images.pexels.com/photos/3131634/pexels-photo-3131634.jpeg)"}}  >f</div>

      </Carousel.Slide>
    
    </Carousel>

    <h1>{name}</h1>
    <div className='space-y-6'>
         <TextInput 
         value={name}
         onChange={(e)=>setName(e.target.value)}
               size="xl"
      label="Full Name"
      placeholder="enter your full name"
      className='w-1/4'
      withAsterisk
    />

    <Button variant="outline" size='sm'>Submit</Button>

     <PasswordInput
      label="Your password"
      placeholder="Your Password goes here"
      className='w-1/4'
    />

    <Group>
        <Button loading={loading}>Filled button</Button>
        <Button variant="light" loading={loading}>
          Light button
        </Button>
        <Button variant="outline" loading={loading}>
          Outline button
        </Button>
      </Group>

      <Switch checked={loading} onChange={()=>setLoading(!loading)} label="Loading state" mt="md" />



         <Menu shadow="md" width={200}>
      <Menu.Target>
        <Burger opened={opened} onClick={toggle} aria-label="Toggle navigation" />
   
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label>Application</Menu.Label>
        <Menu.Item >
          Settings
        </Menu.Item>
        <Menu.Item >
          Messages
        </Menu.Item>
        <Menu.Item >
          Gallery
        </Menu.Item>
        <Menu.Item
          rightSection={
            <Text size="xs" c="dimmed">
              ⌘K
            </Text>
          }
        >
          Search
        </Menu.Item>

        <Menu.Divider />

        <Menu.Label>Danger zone</Menu.Label>
        <Menu.Item
        >
          Transfer my data
        </Menu.Item>
        <Menu.Item
          color="red"
        >
          Delete my account
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>


  <Modal opened={modalopened} onClose={close} title="Authentication" centered>
    This is modal content
      </Modal>

      <Button variant="default" onClick={open}>
        Open modal
      </Button>


       <Tabs defaultValue="gallery">
      <Tabs.List>
        <Tabs.Tab value="gallery" >
          Gallery
        </Tabs.Tab>
        <Tabs.Tab value="messages" >
          Messages
        </Tabs.Tab>
        <Tabs.Tab value="settings" >
          Settings
        </Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="gallery">
        Gallery tab content
      </Tabs.Panel>

      <Tabs.Panel value="messages">
        Messages tab content
      </Tabs.Panel>

      <Tabs.Panel value="settings">
       settings ko content
      </Tabs.Panel>
    </Tabs>
    </div>
    </div>
  )
}

export default MantineUi