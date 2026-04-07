const parsePagination = (query) => {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.max(Math.min(parseInt(query.limit, 10) || 20, 100), 1);
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

const parseSort = (query, defaultSort = '-createdAt') => {
  if (!query.sort) {
    return defaultSort;
  }

  const fields = query.sort
    .split(',')
    .map((sortKey) => sortKey.trim())
    .filter(Boolean)
    .map((field) => {
      if (field.startsWith('-')) {
        return field;
      }
      return field;
    });

  return fields.length > 0 ? fields.join(' ') : defaultSort;
};

const parseSearchFilter = (query, searchFields = []) => {
  const search = (query.search || '').trim();
  if (!search || searchFields.length === 0) {
    return {};
  }

  return {
    $or: searchFields.map((field) => ({ [field]: { $regex: search, $options: 'i' } })),
  };
};

module.exports = {
  parsePagination,
  parseSort,
  parseSearchFilter,
};
