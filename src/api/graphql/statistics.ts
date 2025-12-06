export const GET_STATISTICS = `
  query GetStatisticsByUser {
    getStatisticsByUser {
      categories {
        id
        categoryName
        count
      }
      
      punctuality {
        totalCompleted
        onTimeCompleted
        completionRate
      }
      
      
      spending {
        totalSpent
        averageOrderPrice
        totalCompletedOrders
      }
      
      orderStatuses {
        status
        count
      }
    }
  }
`;
