import { axiosInstance } from '@kubb/plugin-client/clients/axios'

// ASP.NET binds repeated query parameters (`?Keywords=a&Keywords=b`) but ignores
// the indexed form (`Keywords[]=a`) produced by axios' default array serializer.
// Kubb does not expose paramsSerializer, so configure the shared instance once.
axiosInstance.defaults.paramsSerializer = { indexes: null }
