export const getData = async (model: any, type: string, params?: object) => {
  try {
    switch (type) {
      case 'get-all':
        return model.find()
      case 'get-one':
        return await model.findOne(params)
      case 'create':
        return await model.create(params)
      case 'update':
        return await model.updateOne(params)
      case 'delete':
        return await model.deleteOne(params)
      case 'delete-all':
        return await model.deleteMany()
      default:
        return
    }
  } catch (err) {
    console.log('操作有误', err)
  }
}
