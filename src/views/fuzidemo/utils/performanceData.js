// 绩效数据
export const performanceData = [
  {
    id: 'A',
    name: '工作业绩',
    score: 90,
    weight: '40%',
    description: '工作业绩相关指标',
    parentId: null,
    children: [
      {
        id: 'A1',
        name: '任务完成度',
        score: 95,
        weight: '60%',
        comment: '超额完成任务',
        parentId: 'A',
        children: [
          {
            id: 'A1-1',
            name: '项目X完成率',
            target: '100%',
            actual: '110%',
            score: 100,
            weight: '50%',
            parentId: 'A1',
            children: [
              {
                id: 'A1-1-1',
                name: '代码质量评估',
                target: '95%',
                actual: '98%',
                score: 98,
                weight: '30%',
                parentId: 'A1-1',
                children: []
              }
            ]
          },
          {
            id: 'A1-2',
            name: '项目Y进度',
            target: '80%',
            actual: '85%',
            score: 90,
            weight: '50%',
            parentId: 'A1',
            children: []
          }
        ]
      },
      {
        id: 'A2',
        name: '工作质量',
        score: 85,
        weight: '40%',
        comment: '质量良好',
        parentId: 'A',
        children: []
      }
    ]
  },
  {
    id: 'B',
    name: '工作态度',
    score: 85,
    weight: '30%',
    description: '工作态度相关指标',
    parentId: null,
    children: [
      {
        id: 'B1',
        name: '考勤情况',
        score: 90,
        weight: '50%',
        comment: '全勤',
        parentId: 'B',
        children: []
      },
      {
        id: 'B2',
        name: '团队协作',
        score: 80,
        weight: '50%',
        comment: '积极参与',
        parentId: 'B',
        children: []
      }
    ]
  },
  {
    id: 'C',
    name: '创新能力',
    score: 88,
    weight: '20%',
    description: '创新相关指标',
    parentId: null,
    children: []
  },
  {
    id: 'D',
    name: '客户满意度',
    score: 92,
    weight: '10%',
    description: '客户评价指标',
    parentId: null,
    children: []
  }
]

// 查找节点及其所有父级
export function findNodeById(data, id) {
  for (const node of data) {
    if (node.id === id) {
      return { node, path: [] }
    }
    if (node.children && node.children.length) {
      const result = findNodeById(node.children, id)
      if (result) {
        return { node: result.node, path: [node, ...result.path] }
      }
    }
  }
  return null
}

// 获取某个节点的子节点
export function getChildrenById(data, id) {
  if (id === 'root') {
    return data // 根节点返回所有一级数据
  }

  const result = findNodeById(data, id)
  return result ? result.node.children || [] : []
}

// 获取节点的完整路径
export function getNodePath(data, id) {
  if (id === 'root') {
    return [{ id: 'root', name: '所有绩效' }]
  }

  const result = findNodeById(data, id)
  if (result) {
    return [{ id: 'root', name: '所有绩效' }, ...result.path, result.node]
  }
  return [{ id: 'root', name: '所有绩效' }]
}
