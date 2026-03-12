<template>
<div class="app-container">
  <header class="header">
    <h1>{{ $t('app.title') }}</h1>
    <div class="lan_switcher">
      <el-button 
        size="small" 
        :type="locale === 'en' ? 'primary' : 'default'" 
        @click="switchLanguage('en')"
      >
        English
      </el-button>
      <el-button 
        size="small" 
        :type="locale === 'uz' ? 'primary' : 'default'" 
        @click="switchLanguage('uz')"
      >
        O'zbekcha
      </el-button>
    </div>
  </header>
  <main class="main-content">
    <div class="input-area">
      <el-input 
        v-model="newTaskName"
        style="width: 300px;margin-right: 10px;" 
        :placeholder="$t('task.placeholder')"
        clearable
        />
        <el-button type="primary" @click="addTask">{{ $t('task.add') }}</el-button>
    </div>
    <el-table :data="tasks" border stripe v-loading="loading" style="width:100%;margin-top: 20px">
      <el-table-column prop="name" :label="$t('task.name')" min-width="200"/>
      <el-table-column :label="$t('task.status')" width="120">
        <template #default="scope">
          <el-tag :type="scope.row.isCompleted ? 'success':'warning'">
            {{ scope.row.isCompleted ? $t('task.completed') : $t('task.pending') }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column :label="$t('task.action')" width="200">
        <template #default="scope">
          <el-button 
            size="small" 
            :type="scope.row.isCompleted ? 'info':'success'" 
            @click="toggleTaskStatus(scope.row)"
          >
            {{ scope.row.isCompleted ? $t('task.undo') : $t('task.complete') }}
          </el-button>
          <el-button 
            size="small" 
            type="danger" 
            @click="deleteTask(scope.row._id)">
            {{ $t('task.delete') }}
          </el-button>
        </template>

      </el-table-column>
    </el-table>
  </main>
</div>
</template>

<script setup>
import {ref, onMounted} from 'vue'
import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'
import { setSavedLocale } from './i18n'

const API_BASE = '/api'

const { t, locale } = useI18n()
const newTaskName = ref('')

const loading = ref(false);

const tasks = ref([])

const fetchTasks = async () => {
  loading.value = true
  try {
    console.log(API_BASE)
    const res = await fetch(`${API_BASE}/tasks`)
    if (!res.ok) throw new Error('Failed to load tasks')
    const data = await res.json()
    if (data.success) {
      tasks.value = data.data
    } else {
      throw new Error(data.message || 'Load failed')
    }
  } catch (err) {
    ElMessage.error(t('message.loadError'))
    console.error(err)
  } finally {
    loading.value = false
  }
}

onMounted(fetchTasks)

//the method of the task addition
const addTask = async () => {
  if (newTaskName.value.trim() === ''){
    ElMessage.warning(t('message.emptyTaskName'))
    return
  }
  try {
    const res = await fetch(`${API_BASE}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newTaskName.value.trim() })
    })
    const data = await res.json()
    if (!res.ok || !data.success) throw new Error(data.message || 'Add failed')
    tasks.value.unshift(data.data)
    newTaskName.value = ''
  } catch (err) {
    ElMessage.error(t('message.addError'))
    console.error(err)
  }
}

//the method of the language switch
const switchLanguage = (lang) => {
  locale.value = lang
  setSavedLocale(lang)
}

//the method of the task status toggle
const toggleTaskStatus = async (task) => {
  try {
    const res = await fetch(`${API_BASE}/tasks/${task._id || task.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isCompleted: !task.isCompleted })
    })
    const data = await res.json()
    if (!res.ok || !data.success) throw new Error(data.message || 'Update failed')
    Object.assign(task, data.data)
  } catch (err) {
    ElMessage.error(t('message.updateError'))
    console.error(err)
  }
}

// the method of the task deletion
const deleteTask = async (taskId) => {
  try {
    const res = await fetch(`${API_BASE}/tasks/${taskId}`, { method: 'DELETE' })
    const data = await res.json()
    if (!res.ok || !data.success) throw new Error(data.message || 'Delete failed')
    tasks.value = tasks.value.filter(task => (task._id || task.id) !== taskId)
  } catch (err) {
    ElMessage.error(t('message.deleteError'))
    console.error(err)
  }
}
</script>

<style scoped>
.app-container{
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px solid #ebeef5;
  padding-bottom: 15px;
  margin-bottom: 20px;
}
</style>